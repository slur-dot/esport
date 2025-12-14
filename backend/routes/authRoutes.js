import { Router } from "express"
import { registerUser, loginUser, socialLogin } from "../controllers/authController.js"
import { registerValidation, loginValidation } from "../middleware/validationMiddleware.js"

const router = Router()

// Test route
router.get("/test", (req, res) => {
  console.log("Test route hit!")
  res.json({ message: "Backend is working!" })
})

router.post("/register", registerValidation, registerUser)
router.post("/login", loginValidation, loginUser)
router.post("/social-login", socialLogin)

export default router 