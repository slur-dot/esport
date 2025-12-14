import express from "express"
import cors from "cors"
import helmet from "helmet"
import compression from "compression"
import morgan from "morgan"
import rateLimit from "express-rate-limit"
import { connectDB } from "./config/db.js"
import { loadEnv } from "./config/env.js"
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import rewardRoutes from "./routes/rewardRoutes.js"
import tournamentRoutes from "./routes/tournamentRoutes.js"
import tournamentRegistrationRoutes from "./routes/tournamentRegistrationRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"
import notificationRoutes from "./routes/notificationRoutes.js"
import { errorHandler } from "./middleware/errorHandler.js"

console.log("=== SERVER STARTUP ===")
loadEnv()
console.log("Environment loaded")
console.log("MONGO_URI exists:", !!process.env.MONGO_URI)
console.log("JWT_SECRET exists:", !!process.env.JWT_SECRET)

const app = express()
app.set("trust proxy", 1)

// Basic health check
app.get("/", (req, res) => {
  console.log("Root route hit")
  res.json({ message: "Esports Platform Backend API", status: "running" })
})

// Middleware
// CORS: support multiple allowed origins via FRONTEND_URLS (comma-separated) or single FRONTEND_URL
const allowedOriginsRaw = (process.env.FRONTEND_URLS || process.env.FRONTEND_URL || '').trim();
const allowedOrigins = allowedOriginsRaw
  ? allowedOriginsRaw.split(',').map(o => o.trim()).filter(Boolean)
  : []

app.use(cors({
  origin: (origin, callback) => {
    // In development, if no explicit FRONTEND_URLS are provided, reflect the request origin for convenience
    if (process.env.NODE_ENV !== 'production' && allowedOrigins.length === 0) {
      return callback(null, true)
    }
    if (!origin) return callback(null, true) // allow non-browser or same-origin
    if (allowedOrigins.includes(origin)) return callback(null, true)
    return callback(new Error(`Not allowed by CORS: ${origin}`))
  },
  credentials: true
}))
// Security headers
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}))
// Compression
app.use(compression())
// Request logging
app.use(morgan(process.env.NODE_ENV !== 'production' ? 'dev' : 'combined'))
// Basic rate limiting for API
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
})
app.use('/api', apiLimiter)
app.use(express.json())

console.log("Setting up routes...")
// Routes
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/rewards", rewardRoutes)
app.use("/api/tournaments", tournamentRoutes)
app.use("/api/tournaments", tournamentRegistrationRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/notifications", notificationRoutes)

// 404 handler
app.use((req, res, next) => {
  if (!req.route) {
    return res.status(404).json({ message: 'Not Found' })
  }
  next()
})
// Error handler
app.use(errorHandler)

const PORT = process.env.PORT || 5000

console.log("Connecting to database...")
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`=== SERVER READY ===`)
    console.log(`Server running on port ${PORT}`)
    console.log(`Health check: http://localhost:${PORT}`)
    console.log(`Auth test: http://localhost:${PORT}/api/auth/test`)
  })
}) 