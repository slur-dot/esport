import mongoose from "mongoose"
import bcrypt from "bcryptjs"

const linkedAccountSchema = new mongoose.Schema({
  platform: {
    type: String,
    enum: ['discord', 'twitch', 'steam', 'epic', 'xbox', 'playstation'],
    required: true
  },
  username: {
    type: String,
    required: true
  },
  profileUrl: String,
  verified: {
    type: Boolean,
    default: false
  }
})

const gameStatsSchema = new mongoose.Schema({
  gameTitle: {
    type: String,
    required: true
  },
  rank: String,
  level: Number,
  winRate: {
    type: Number,
    default: 0
  },
  totalMatches: {
    type: Number,
    default: 0
  },
  totalWins: {
    type: Number,
    default: 0
  },
  totalLosses: {
    type: Number,
    default: 0
  },
  tournamentWins: {
    type: Number,
    default: 0
  },
  bestPlacement: String,
  lastPlayed: Date
})

const notificationSettingsSchema = new mongoose.Schema({
  tournamentReminders: {
    type: Boolean,
    default: true
  },
  teamInvitations: {
    type: Boolean,
    default: true
  },
  matchUpdates: {
    type: Boolean,
    default: true
  },
  marketingEmails: {
    type: Boolean,
    default: false
  },
  pushNotifications: {
    type: Boolean,
    default: true
  }
})

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Please add a username"],
      unique: true,
      minlength: 3,
      maxlength: 20
    },
    email: {
      type: String,
      required: [true, "Please add an email"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: function() {
        // Password is not required for social login users
        return !this.socialProviders || this.socialProviders.length === 0;
      },
      minlength: 6,
    },
    // Social Authentication
    socialProviders: [{
      provider: {
        type: String,
        enum: ['google', 'facebook', 'discord'],
        required: true
      },
      providerId: {
        type: String,
        required: true
      },
      email: String,
      name: String,
      avatar: String,
      accessToken: String,
      refreshToken: String,
      profile: mongoose.Schema.Types.Mixed
    }],
    phone: {
      type: String,
      match: [/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number']
    },
    // Profile Information
    displayName: String,
    bio: {
      type: String,
      maxlength: 500
    },
    avatar: {
      type: String,
      default: '/placeholder-user.jpg'
    },
    location: {
      country: String,
      timezone: String
    },
    dateOfBirth: Date,
    // Gaming Profile
    preferredGames: [{
      type: String,
      enum: ['valorant', 'csgo', 'dota2', 'lol', 'fortnite', 'apex', 'rocketleague', 'overwatch2']
    }],
    gameStats: [gameStatsSchema],
    linkedAccounts: [linkedAccountSchema],
    // User Status & Role
    role: {
      type: String,
      enum: ['player', 'organizer', 'admin', 'moderator'],
      default: 'player'
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'banned', 'suspended'],
      default: 'active'
    },
    level: {
      type: Number,
      default: 1
    },
    experiencePoints: {
      type: Number,
      default: 0
    },
    // Points & Rewards
    totalPoints: {
      type: Number,
      default: 0
    },
    availablePoints: {
      type: Number,
      default: 0
    },
    totalEarnings: {
      type: Number,
      default: 0
    },
    // Tournament Statistics
    tournamentsPlayed: {
      type: Number,
      default: 0
    },
    tournamentsWon: {
      type: Number,
      default: 0
    },
    winRate: {
      type: Number,
      default: 0
    },
    // Settings
    isProfilePublic: {
      type: Boolean,
      default: true
    },
    showOnlineStatus: {
      type: Boolean,
      default: true
    },
    notificationSettings: {
      type: notificationSettingsSchema,
      default: () => ({})
    },
    // Security
    twoFactorEnabled: {
      type: Boolean,
      default: false
    },
    twoFactorSecret: String,
    // Verification
    isEmailVerified: {
      type: Boolean,
      default: false
    },
    isPhoneVerified: {
      type: Boolean,
      default: false
    },
    emailVerificationToken: String,
    phoneVerificationCode: String,
    // Activity
    lastLogin: Date,
    lastActive: Date,
    isOnline: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true,
  }
)

// Encrypt password before saving
userSchema.pre("save", async function (next) {
  console.log("Pre-save middleware triggered for user:", this.email)
  console.log("Password modified:", this.isModified("password"))
  
  if (!this.isModified("password") || !this.password) {
    console.log("Password not modified or empty, skipping hash")
    return next()
  }
  
  console.log("Hashing password...")
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  console.log("Password hashed successfully")
  next()
})

// Update last active timestamp
userSchema.pre("save", function (next) {
  if (this.isNew || this.isModified()) {
    this.lastActive = new Date()
  }
  next()
})

// Calculate win rate before saving
userSchema.pre("save", function (next) {
  if (this.tournamentsPlayed > 0) {
    this.winRate = Math.round((this.tournamentsWon / this.tournamentsPlayed) * 100)
  }
  next()
})

userSchema.methods.matchPassword = async function (enteredPassword) {
  if (!this.password) {
    return false; // Social login users don't have passwords
  }
  return bcrypt.compare(enteredPassword, this.password)
}

// Add experience points and level up
userSchema.methods.addExperience = function (points) {
  this.experiencePoints += points
  const newLevel = Math.floor(this.experiencePoints / 100) + 1
  if (newLevel > this.level) {
    this.level = newLevel
    return { leveledUp: true, newLevel }
  }
  return { leveledUp: false, newLevel: this.level }
}

// Add tournament points
userSchema.methods.addTournamentPoints = function (points) {
  this.totalPoints += points
  this.availablePoints += points
}

// Get user's game stats for a specific game
userSchema.methods.getGameStats = function (gameTitle) {
  return this.gameStats.find(stat => stat.gameTitle === gameTitle)
}

// Update game stats
userSchema.methods.updateGameStats = function (gameTitle, stats) {
  const existingStats = this.gameStats.find(stat => stat.gameTitle === gameTitle)
  if (existingStats) {
    Object.assign(existingStats, stats)
  } else {
    this.gameStats.push({ gameTitle, ...stats })
  }
}

// Add social provider
userSchema.methods.addSocialProvider = function (provider, providerData) {
  const existingProvider = this.socialProviders.find(p => p.provider === provider && p.providerId === providerData.providerId)
  
  if (existingProvider) {
    // Update existing provider
    Object.assign(existingProvider, providerData)
  } else {
    // Add new provider
    this.socialProviders.push({ provider, ...providerData })
  }
  
  // Update avatar if not set and provider has one
  if (!this.avatar || this.avatar === '/placeholder-user.jpg') {
    if (providerData.avatar) {
      this.avatar = providerData.avatar
    }
  }
}

// Check if user has social provider
userSchema.methods.hasSocialProvider = function (provider) {
  return this.socialProviders.some(p => p.provider === provider)
}

const User = mongoose.models.User || mongoose.model("User", userSchema)

export default User 