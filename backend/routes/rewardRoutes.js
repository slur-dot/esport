import express from "express"
import { protect, restrictTo } from "../middleware/authMiddleware.js"
import {
  getRewards,
  getTournamentRewards,
  getUserRewards,
  awardReward,
  redeemReward,
  createReward,
  updateReward,
  deleteReward,
  calculateTournamentRewards
} from "../controllers/rewardController.js"

const router = express.Router()

// Public routes
router.route("/").get(getRewards).post(protect, restrictTo('admin'), createReward)
router.get("/tournament/:tournamentId", getTournamentRewards)

// Protected routes
router.get("/user", protect, getUserRewards)
router.post("/award", protect, restrictTo('admin'), awardReward)
router.post("/redeem/:userRewardId", protect, redeemReward)
router.post("/calculate-tournament/:tournamentId", protect, restrictTo('admin'), calculateTournamentRewards)

// Admin only routes
router.route("/:id")
  .put(protect, restrictTo('admin'), updateReward)
  .delete(protect, restrictTo('admin'), deleteReward)

export default router 