import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import Discord from "next-auth/providers/discord"
import { connectToDatabase } from "@/lib/mongodb"
import jwt from "jsonwebtoken"

const authConfig = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Discord({
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google" || account?.provider === "discord") {
        try {
          const { db } = await connectToDatabase()
          const usersCollection = db.collection("users")
          
          // Check if user already exists
          let existingUser = await usersCollection.findOne({ email: user.email })
          
          if (existingUser) {
            // Update social provider info if not already present
            const hasProvider = existingUser.socialProviders?.some(
              (p: any) => p.provider === account.provider
            )
            
            if (!hasProvider) {
              await usersCollection.updateOne(
                { _id: existingUser._id },
                {
                  $push: {
                    socialProviders: {
                      provider: account.provider,
                      providerId: account.providerAccountId,
                      email: user.email,
                      name: user.name,
                      avatar: user.image,
                      profile: profile
                    }
                  }
                } as any
              )
            }
          } else {
            // Create new user
            const newUser = {
              email: user.email,
              username: user.name?.replace(/\s+/g, '').toLowerCase() + Math.random().toString(36).substr(2, 4),
              socialProviders: [{
                provider: account.provider,
                providerId: account.providerAccountId,
                email: user.email,
                name: user.name,
                avatar: user.image,
                profile: profile
              }],
              createdAt: new Date(),
              updatedAt: new Date()
            }
            
            const result = await usersCollection.insertOne(newUser)
            existingUser = { ...newUser, _id: result.insertedId }
          }
          
          // Store user info in the user object for session
          user.id = existingUser._id.toString()
          user.username = existingUser.username
          
          return true
        } catch (error) {
          console.error("Error in signIn callback:", error)
          return false
        }
      }
      return true
    },
    async session({ session, token }) {
      if (token.sub) {
        session.user.id = token.sub
        session.user.username = token.username as string
      }
      // Expose backend JWT to the client so it can call Express APIs
      if ((token as any).backendJwt) {
        (session as any).accessToken = (token as any).backendJwt as string
      }
      return session
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.username = user.username
      }
      // Mint a backend-compatible JWT so the client can call protected Express routes
      try {
        const userId = token.sub || (user as any)?.id
        if (userId && process.env.JWT_SECRET) {
          ;(token as any).backendJwt = jwt.sign(
            { id: userId },
            process.env.JWT_SECRET,
            { expiresIn: "30d" }
          )
        }
      } catch (e) {
        console.error("Failed to sign backend JWT in NextAuth jwt callback", e)
      }
      return token
    },
  },
})

export const { handlers, signIn, signOut, auth } = authConfig
export const { GET, POST } = handlers 