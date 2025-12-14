import User from "../models/User.js"
import jwt from "jsonwebtoken"
import { validationResult } from "express-validator"

const generateToken = (id) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log("Generating token for user ID:", id)
    console.log("JWT_SECRET exists:", !!process.env.JWT_SECRET)
  }
  
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables")
  }
  
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  })
}

export const registerUser = async (req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log("=== REGISTER REQUEST ===")
    console.log("Request body:", req.body)
  }
  
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    console.log("Validation errors:", errors.array())
    return res.status(400).json({ errors: errors.array() })
  }

  const { username, email, password } = req.body

  try {
    if (process.env.NODE_ENV !== 'production') console.log("Checking if user exists with email:", email)
    const userExists = await User.findOne({ email })
    if (userExists) {
      console.log("User already exists")
      return res.status(400).json({ message: "User already exists" })
    }

    if (process.env.NODE_ENV !== 'production') console.log("Creating new user...")
    const user = await User.create({ username, email, password })
    if (process.env.NODE_ENV !== 'production') {
      console.log("User created successfully:", {
        id: user._id,
        username: user.username,
        email: user.email
      })
    }

    const response = {
      _id: user._id,
      username: user.username,
      email: user.email,
      token: generateToken(user._id),
    }
    
    if (process.env.NODE_ENV !== 'production') console.log("Sending response:", response)
    res.status(201).json(response)
  } catch (error) {
    console.error("Error in registerUser:", error)
    next(error)
  }
}

export const loginUser = async (req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log("=== LOGIN REQUEST ===")
    console.log("Request body:", { email: req.body.email, password: "[HIDDEN]" })
  }
  
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    console.log("Login validation errors:", errors.array())
    return res.status(400).json({ errors: errors.array() })
  }

  const { email, password } = req.body

  try {
    if (process.env.NODE_ENV !== 'production') console.log("Looking for user with email:", email)
    const user = await User.findOne({ email })
    
    if (!user) {
      console.log("User not found with email:", email)
      return res.status(401).json({ message: "Invalid credentials" })
    }
    
    if (process.env.NODE_ENV !== 'production') console.log("User found, checking password...")
    const isPasswordMatch = await user.matchPassword(password)
    if (process.env.NODE_ENV !== 'production') console.log("Password match result:", isPasswordMatch)
    
    if (isPasswordMatch) {
      if (process.env.NODE_ENV !== 'production') {
        console.log("Login successful for user:", {
          id: user._id,
          username: user.username,
          email: user.email
        })
      }
      
      const response = {
        _id: user._id,
        username: user.username,
        email: user.email,
        token: generateToken(user._id),
      }
      
      if (process.env.NODE_ENV !== 'production') console.log("Sending login response")
      res.json(response)
    } else {
      if (process.env.NODE_ENV !== 'production') console.log("Invalid password for user:", email)
      res.status(401).json({ message: "Invalid credentials" })
    }
  } catch (error) {
    console.error("Error in loginUser:", error)
    next(error)
  }
}

// Social login handler for NextAuth integration
export const socialLogin = async (req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log("=== SOCIAL LOGIN REQUEST ===")
    console.log("Request body:", req.body)
  }
  
  const { provider, providerId, email, name, avatar, profile } = req.body

  try {
    if (process.env.NODE_ENV !== 'production') console.log("Looking for user with social provider:", provider, providerId)
    
    // First, try to find user by social provider
    let user = await User.findOne({
      'socialProviders.provider': provider,
      'socialProviders.providerId': providerId
    })
    
    if (!user) {
      // If not found by provider, try to find by email
      user = await User.findOne({ email: email.toLowerCase() })
      
      if (user) {
        if (process.env.NODE_ENV !== 'production') console.log("Found existing user by email, adding social provider")
        // Add social provider to existing user
        user.addSocialProvider(provider, {
          providerId,
          email,
          name,
          avatar,
          profile
        })
        await user.save()
      } else {
        if (process.env.NODE_ENV !== 'production') console.log("Creating new user from social login")
        // Create new user from social login
        user = await User.create({
          username: name || email.split('@')[0],
          email: email.toLowerCase(),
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
          isEmailVerified: true, // Social logins are pre-verified
          role: 'player',
          status: 'active'
        })
      }
    } else {
      if (process.env.NODE_ENV !== 'production') console.log("Found existing user with social provider")
      // Update last login
      user.lastLogin = new Date()
      await user.save()
    }

    const response = {
      _id: user._id,
      username: user.username,
      email: user.email,
      token: generateToken(user._id),
    }
    
    if (process.env.NODE_ENV !== 'production') console.log("Sending social login response")
    res.json(response)
  } catch (error) {
    console.error("Error in socialLogin:", error)
    next(error)
  }
} 