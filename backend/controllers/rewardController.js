import { Reward, UserReward } from '../models/Reward.js';
import User from '../models/User.js';
import Notification from '../models/Notification.js';
import asyncHandler from 'express-async-handler';

// @desc    Get all rewards
// @route   GET /api/rewards
// @access  Public
export const getRewards = asyncHandler(async (req, res) => {
  const { category, type, tournament, isActive = true } = req.query;
  
  const query = { isActive };
  if (category) query.category = category;
  if (type) query.type = type;
  if (tournament) query.tournament = tournament;

  const rewards = await Reward.find(query)
    .populate('tournament', 'tournamentName gameTitle')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: rewards
  });
});

// @desc    Get tournament rewards
// @route   GET /api/rewards/tournament/:tournamentId
// @access  Public
export const getTournamentRewards = asyncHandler(async (req, res) => {
  const { tournamentId } = req.params;

  const rewards = await Reward.find({ 
    tournament: tournamentId,
    isActive: true 
  }).sort({ placement: 1 });

  res.status(200).json({
    success: true,
    data: rewards
  });
});

// @desc    Get user rewards
// @route   GET /api/rewards/user
// @access  Private
export const getUserRewards = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const userRewards = await UserReward.find({ user: userId })
    .populate('reward')
    .populate('tournament', 'tournamentName gameTitle')
    .sort({ earnedAt: -1 });

  const totalPoints = userRewards.reduce((sum, ur) => sum + ur.pointsEarned, 0);
  const totalRewards = userRewards.length;
  const redeemedCount = userRewards.filter(ur => ur.isRedeemed).length;

  res.status(200).json({
    success: true,
    data: {
      rewards: userRewards,
      stats: {
        totalPoints,
        totalRewards,
        redeemedCount,
        pendingCount: totalRewards - redeemedCount
      }
    }
  });
});

// @desc    Award reward to user
// @route   POST /api/rewards/award
// @access  Private (Admin/System)
export const awardReward = asyncHandler(async (req, res) => {
  const { 
    userId, 
    rewardId, 
    tournamentId, 
    placement, 
    pointsEarned = 0, 
    reason 
  } = req.body;

  // Check if user exists
  const user = await User.findById(userId);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Check if reward exists
  const reward = await Reward.findById(rewardId);
  if (!reward) {
    res.status(404);
    throw new Error('Reward not found');
  }

  // Check if user already has this reward for this tournament
  const existingReward = await UserReward.findOne({
    user: userId,
    reward: rewardId,
    tournament: tournamentId
  });

  if (existingReward) {
    res.status(400);
    throw new Error('User already has this reward for this tournament');
  }

  // Create user reward
  const userReward = await UserReward.create({
    user: userId,
    reward: rewardId,
    tournament: tournamentId,
    placement,
    pointsEarned,
    reason
  });

  // Update user points and stats
  if (pointsEarned > 0) {
    user.addTournamentPoints(pointsEarned);
    user.addExperience(pointsEarned / 2); // Half points as XP
    await user.save();
  }

  // Create notification
  await Notification.createNotification({
    recipient: userId,
    type: 'reward_earned',
    title: 'Reward Earned!',
    message: `You've earned the ${reward.name} reward${placement ? ` for ${placement} place` : ''}!`,
    data: {
      rewardId,
      tournamentId,
      placement,
      amount: pointsEarned
    },
    category: 'achievement',
    priority: 'high'
  });

  const populatedReward = await UserReward.findById(userReward._id)
    .populate('reward')
    .populate('tournament', 'tournamentName');

  res.status(201).json({
    success: true,
    data: populatedReward
  });
});

// @desc    Redeem reward
// @route   POST /api/rewards/redeem/:userRewardId
// @access  Private
export const redeemReward = asyncHandler(async (req, res) => {
  const { userRewardId } = req.params;
  const userId = req.user._id;

  const userReward = await UserReward.findOne({
    _id: userRewardId,
    user: userId,
    isRedeemed: false
  }).populate('reward');

  if (!userReward) {
    res.status(404);
    throw new Error('Reward not found or already redeemed');
  }

  const user = await User.findById(userId);
  const reward = userReward.reward;

  // Check if user has enough points (if it's a points-based reward)
  if (reward.pointsCost > 0 && user.availablePoints < reward.pointsCost) {
    res.status(400);
    throw new Error('Insufficient points');
  }

  // Deduct points if required
  if (reward.pointsCost > 0) {
    user.availablePoints -= reward.pointsCost;
    await user.save();
  }

  // Mark as redeemed
  userReward.isRedeemed = true;
  userReward.redeemedAt = new Date();
  await userReward.save();

  // Update reward redemption count
  if (reward.maxRedemptions) {
    reward.currentRedemptions += 1;
    await reward.save();
  }

  res.status(200).json({
    success: true,
    data: userReward
  });
});

// @desc    Create reward (Admin only)
// @route   POST /api/rewards
// @access  Private (Admin)
export const createReward = asyncHandler(async (req, res) => {
  const reward = await Reward.create(req.body);

  res.status(201).json({
    success: true,
    data: reward
  });
});

// @desc    Update reward (Admin only)
// @route   PUT /api/rewards/:id
// @access  Private (Admin)
export const updateReward = asyncHandler(async (req, res) => {
  const reward = await Reward.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!reward) {
    res.status(404);
    throw new Error('Reward not found');
  }

  res.status(200).json({
    success: true,
    data: reward
  });
});

// @desc    Delete reward (Admin only)
// @route   DELETE /api/rewards/:id
// @access  Private (Admin)
export const deleteReward = asyncHandler(async (req, res) => {
  const reward = await Reward.findByIdAndDelete(req.params.id);

  if (!reward) {
    res.status(404);
    throw new Error('Reward not found');
  }

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    Calculate tournament rewards
// @route   POST /api/rewards/calculate-tournament/:tournamentId
// @access  Private (Admin/Organizer)
export const calculateTournamentRewards = asyncHandler(async (req, res) => {
  const { tournamentId } = req.params;
  const { results } = req.body; // Array of { userId, placement, points }

  const rewards = [];

  for (const result of results) {
    const { userId, placement, points } = result;

    // Find applicable rewards for this placement
    const placementRewards = await Reward.find({
      tournament: tournamentId,
      placement,
      isActive: true
    });

    for (const reward of placementRewards) {
      try {
        const userReward = await awardReward({
          body: {
            userId,
            rewardId: reward._id,
            tournamentId,
            placement,
            pointsEarned: points,
            reason: `Tournament placement: ${placement}`
          }
        });
        rewards.push(userReward);
      } catch (error) {
        console.error(`Error awarding reward to user ${userId}:`, error.message);
      }
    }
  }

  res.status(200).json({
    success: true,
    data: {
      message: `Awarded ${rewards.length} rewards`,
      rewards
    }
  });
}); 