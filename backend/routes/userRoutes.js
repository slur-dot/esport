import express from "express"
import { protect } from "../middleware/authMiddleware.js"
import User from "../models/User.js"

const router = express.Router()

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password")
    
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.json({
      success: true,
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
        displayName: user.displayName || user.username,
        bio: user.bio || '',
        avatar: user.avatar || '/placeholder-user.jpg',
        createdAt: user.createdAt,
        totalPoints: user.totalPoints || 0,
        availablePoints: user.availablePoints || 0,
        level: user.level || 1,
        experiencePoints: user.experiencePoints || 0,
        role: user.role || 'user',
        gameStats: user.gameStats || [],
        linkedAccounts: user.linkedAccounts || [],
        preferredGames: user.preferredGames || [],
        location: user.location || { country: '', timezone: '' },
        tournamentsPlayed: user.tournamentsPlayed || 0,
        tournamentsWon: user.tournamentsWon || 0,
        winRate: user.winRate || 0,
        totalEarnings: user.totalEarnings || 0
      }
    })
  } catch (error) {
    console.error("Error getting user profile:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
router.put("/profile", protect, async (req, res) => {
  try {
    const { username, email } = req.body
    
    const user = await User.findById(req.user._id)
    
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    // Check if email is already taken by another user
    if (email && email !== user.email) {
      const emailExists = await User.findOne({ email, _id: { $ne: user._id } })
      if (emailExists) {
        return res.status(400).json({ message: "Email already taken" })
      }
    }

    // Update fields
    if (username) user.username = username
    if (email) user.email = email

    await user.save()

    res.json({
      success: true,
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
        displayName: user.displayName || user.username,
        bio: user.bio || '',
        avatar: user.avatar || '/placeholder-user.jpg',
        totalPoints: user.totalPoints || 0,
        availablePoints: user.availablePoints || 0,
        level: user.level || 1,
        experiencePoints: user.experiencePoints || 0,
        gameStats: user.gameStats || [],
        linkedAccounts: user.linkedAccounts || [],
        preferredGames: user.preferredGames || [],
        location: user.location || { country: '', timezone: '' },
        tournamentsPlayed: user.tournamentsPlayed || 0,
        tournamentsWon: user.tournamentsWon || 0,
        winRate: user.winRate || 0,
        totalEarnings: user.totalEarnings || 0
      }
    })
  } catch (error) {
    console.error("Error updating user profile:", error)
    res.status(500).json({ message: "Server error" })
  }
})

export default router 