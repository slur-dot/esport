import mongoose from 'mongoose';

const rewardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['badge', 'trophy', 'title', 'cosmetic', 'points', 'cash'],
    required: true
  },
  category: {
    type: String,
    enum: ['tournament', 'achievement', 'milestone', 'seasonal', 'special'],
    required: true
  },
  pointsCost: {
    type: Number,
    default: 0
  },
  cashValue: {
    type: Number,
    default: 0
  },
  rarity: {
    type: String,
    enum: ['common', 'uncommon', 'rare', 'epic', 'legendary'],
    default: 'common'
  },
  icon: String,
  image: String,
  isActive: {
    type: Boolean,
    default: true
  },
  availableFrom: Date,
  availableUntil: Date,
  maxRedemptions: Number,
  currentRedemptions: {
    type: Number,
    default: 0
  },
  tournament: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tournament'
  },
  placement: {
    type: String,
    enum: ['1st', '2nd', '3rd', 'top5', 'top10', 'participation']
  },
  gameTitle: {
    type: String,
    enum: ['valorant', 'csgo', 'dota2', 'lol', 'fortnite', 'apex', 'rocketleague', 'overwatch2']
  }
}, {
  timestamps: true
});

const userRewardSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reward: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Reward',
    required: true
  },
  tournament: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tournament'
  },
  earnedAt: {
    type: Date,
    default: Date.now
  },
  redeemedAt: Date,
  isRedeemed: {
    type: Boolean,
    default: false
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  placement: String,
  reason: String
}, {
  timestamps: true
});

// Indexes
rewardSchema.index({ category: 1, isActive: 1 });
rewardSchema.index({ tournament: 1, placement: 1 });
userRewardSchema.index({ user: 1, earnedAt: -1 });
userRewardSchema.index({ tournament: 1, user: 1 });

const Reward = mongoose.model('Reward', rewardSchema);
const UserReward = mongoose.model('UserReward', userRewardSchema);

export { Reward, UserReward };
export default Reward; 