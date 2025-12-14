import User from '../models/User.js';
import Tournament from '../models/Tournament.js';
import TournamentParticipant from '../models/TournamentParticipant.js';
import { Reward, UserReward } from '../models/Reward.js';
import Notification from '../models/Notification.js';
import asyncHandler from 'express-async-handler';

// @desc    Get admin dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private (Admin)
export const getAdminDashboard = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalTournaments = await Tournament.countDocuments();
  const activeTournaments = await Tournament.countDocuments({ status: 'ongoing' });
  const totalRegistrations = await TournamentParticipant.countDocuments();

  res.status(200).json({
    success: true,
    data: {
      totalUsers,
      totalTournaments,
      activeTournaments,
      totalRegistrations
    }
  });
});

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
export const getUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;

  const users = await User.find()
    .select('-password -twoFactorSecret')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const total = await User.countDocuments();

  res.status(200).json({
    success: true,
    data: {
      users,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) }
    }
  });
});

// @desc    Update user status
// @route   PATCH /api/admin/users/:id
// @access  Private (Admin)
export const updateUser = asyncHandler(async (req, res) => {
  const { status, role } = req.body;
  
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { status, role },
    { new: true }
  ).select('-password');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

// @desc    Get all tournaments for admin
// @route   GET /api/admin/tournaments
// @access  Private (Admin)
export const getTournaments = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search, status, gameTitle } = req.query;

  const query = {};
  if (search) {
    query.tournamentName = { $regex: search, $options: 'i' };
  }
  if (status) query.status = status;
  if (gameTitle) query.gameTitle = gameTitle;

  const tournaments = await Tournament.find(query)
    .populate('createdBy', 'username email')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const total = await Tournament.countDocuments(query);

  res.status(200).json({
    success: true,
    data: {
      tournaments,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    }
  });
});

// @desc    Approve/reject tournament
// @route   PATCH /api/admin/tournaments/:id/status
// @access  Private (Admin)
export const updateTournamentStatus = asyncHandler(async (req, res) => {
  const { status, reason } = req.body;
  const tournamentId = req.params.id;

  const tournament = await Tournament.findById(tournamentId)
    .populate('createdBy', 'username email');

  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }

  tournament.status = status;
  await tournament.save();

  // Notify tournament creator
  await Notification.createNotification({
    recipient: tournament.createdBy._id,
    type: 'tournament_status',
    title: `Tournament ${status}`,
    message: `Your tournament "${tournament.tournamentName}" has been ${status}.${reason ? ` Reason: ${reason}` : ''}`,
    data: {
      tournamentId: tournament._id
    },
    category: 'tournament',
    priority: 'high'
  });

  res.status(200).json({
    success: true,
    data: tournament
  });
});

// @desc    Delete tournament
// @route   DELETE /api/admin/tournaments/:id
// @access  Private (Admin)
export const deleteTournament = asyncHandler(async (req, res) => {
  const tournament = await Tournament.findById(req.params.id);

  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }

  // Delete related data
  await TournamentParticipant.deleteMany({ tournament: req.params.id });
  await tournament.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    Get tournament registrations
// @route   GET /api/admin/tournaments/:id/registrations
// @access  Private (Admin)
export const getTournamentRegistrations = asyncHandler(async (req, res) => {
  const registrations = await TournamentParticipant.find({ 
    tournament: req.params.id 
  })
    .populate('user', 'username email status')
    .populate('tournament', 'tournamentName')
    .sort({ registrationDate: -1 });

  res.status(200).json({
    success: true,
    data: registrations
  });
});

// @desc    Send notification to users
// @route   POST /api/admin/notifications/send
// @access  Private (Admin)
export const sendNotification = asyncHandler(async (req, res) => {
  const { 
    recipients, // 'all' or array of user IDs
    title, 
    message, 
    category = 'system',
    priority = 'normal'
  } = req.body;

  let userIds = [];

  if (recipients === 'all') {
    const users = await User.find({ status: 'active' }).select('_id');
    userIds = users.map(user => user._id);
  } else if (Array.isArray(recipients)) {
    userIds = recipients;
  } else {
    res.status(400);
    throw new Error('Invalid recipients format');
  }

  // Create notifications for all users
  const notifications = userIds.map(userId => ({
    recipient: userId,
    sender: req.user._id,
    type: 'admin_message',
    title,
    message,
    category,
    priority,
    isSystemMessage: true
  }));

  await Notification.insertMany(notifications);

  res.status(200).json({
    success: true,
    data: {
      message: `Notification sent to ${userIds.length} users`,
      count: userIds.length
    }
  });
});

// @desc    Get system statistics
// @route   GET /api/admin/statistics
// @access  Private (Admin)
export const getSystemStatistics = asyncHandler(async (req, res) => {
  const { period = '30d' } = req.query;

  let dateFilter;
  switch (period) {
    case '7d':
      dateFilter = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      break;
    case '30d':
      dateFilter = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      break;
    case '90d':
      dateFilter = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
      break;
    default:
      dateFilter = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  }

  // User growth over time
  const userGrowth = await User.aggregate([
    { $match: { createdAt: { $gte: dateFilter } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  // Tournament creation over time
  const tournamentGrowth = await Tournament.aggregate([
    { $match: { createdAt: { $gte: dateFilter } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  // Registration trends
  const registrationTrends = await TournamentParticipant.aggregate([
    { $match: { registrationDate: { $gte: dateFilter } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$registrationDate' } },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.status(200).json({
    success: true,
    data: {
      userGrowth,
      tournamentGrowth,
      registrationTrends,
      period
    }
  });
}); 