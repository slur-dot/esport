import NextAuth from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      email: string
      name?: string | null
      image?: string | null
      username?: string
      role?: string
    }
    accessToken?: string
    provider?: string
  }

  interface User {
    id: string
    email: string
    name?: string | null
    image?: string | null
    username?: string
    role?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string
    provider?: string
    username?: string
    role?: string
  }
} 