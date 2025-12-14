import { NextRequest, NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'

const client = new MongoClient(process.env.MONGO_URI!)

export async function POST(request: NextRequest) {
  try {
    const { provider, providerId, email, name, avatar, profile } = await request.json()

    await client.connect()
    const db = client.db()
    
    // Check if user already exists
    let user = await db.collection('users').findOne({
      $or: [
        { email: email.toLowerCase() },
        { 'socialProviders.provider': provider, 'socialProviders.providerId': providerId }
      ]
    })

    if (user) {
      // Update existing user with social provider if not already linked
      const hasProvider = user.socialProviders?.some(
        (p: any) => p.provider === provider && p.providerId === providerId
      )
      
      if (!hasProvider) {
        await db.collection('users').updateOne(
          { _id: user._id },
          {
            $addToSet: {
              socialProviders: {
                provider,
                providerId,
                email,
                name,
                avatar,
                profile
              }
            },
            $set: {
              lastLogin: new Date(),
              avatar: avatar || user.avatar
            }
          }
        )
      } else {
        // Just update last login
        await db.collection('users').updateOne(
          { _id: user._id },
          { $set: { lastLogin: new Date() } }
        )
      }
    } else {
      // Create new user
      const newUser = {
        email: email.toLowerCase(),
        username: name || email.split('@')[0],
        displayName: name,
        avatar: avatar || '/placeholder-user.jpg',
        socialProviders: [{
          provider,
          providerId,
          email,
          name,
          avatar,
          profile
        }],
        role: 'player',
        status: 'active',
        level: 1,
        experiencePoints: 0,
        totalPoints: 0,
        availablePoints: 0,
        totalEarnings: 0,
        tournamentsPlayed: 0,
        tournamentsWon: 0,
        winRate: 0,
        isProfilePublic: true,
        showOnlineStatus: true,
        notificationSettings: {
          tournamentReminders: true,
          teamInvitations: true,
          matchUpdates: true,
          marketingEmails: false,
          pushNotifications: true
        },
        twoFactorEnabled: false,
        isEmailVerified: true,
        isPhoneVerified: false,
        lastLogin: new Date(),
        lastActive: new Date(),
        isOnline: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
      
      const result = await db.collection('users').insertOne(newUser)
      user = { ...newUser, _id: result.insertedId }
    }

    return NextResponse.json({ success: true, user: user?._id })
  } catch (error) {
    console.error('Social callback error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  } finally {
    await client.close()
  }
} 