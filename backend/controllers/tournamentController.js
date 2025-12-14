import Tournament from '../models/Tournament.js';
import TournamentParticipant from '../models/TournamentParticipant.js';
import TournamentMatch from '../models/TournamentMatch.js';
import { awardReward } from './rewardController.js';
import User from '../models/User.js';
import asyncHandler from 'express-async-handler';

const AUTHORIZED_TOURNAMENT_CREATOR_EMAIL = 'ceo@espoergate.com';

// Create a new tournament
export const createTournament = async (req, res) => {
  try {
    if (
      !req.user ||
      (req.user.email || '').toLowerCase() !== AUTHORIZED_TOURNAMENT_CREATOR_EMAIL
    ) {
      return res.status(403).json({
        success: false,
        message: 'Only the authorized account can create tournaments'
      });
    }

    const { pointRewards, ...tournamentData } = req.body;
    
    const fullTournamentData = {
      ...tournamentData,
      createdBy: req.user._id, // Assuming user is attached by auth middleware
      status: tournamentData.status || 'draft' // Default to draft status
    };

    const tournament = new Tournament(fullTournamentData);
    await tournament.save();

    // Log point rewards for future use (could be stored in a separate collection if needed)
    if (pointRewards) {
      console.log(`Tournament ${tournament._id} created with point rewards:`, pointRewards);
    }

    res.status(201).json({
      success: true,
      data: tournament,
      message: 'Tournament created successfully'
    });
  } catch (error) {
    console.error('Error creating tournament:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Get all tournaments
export const getTournaments = async (req, res) => {
  try {
    const { status, gameTitle, page = 1, limit = 10 } = req.query;
    
    const query = {};
    if (status) query.status = status;
    if (gameTitle) query.gameTitle = gameTitle;

    const tournaments = await Tournament.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .populate('createdBy', 'username email');

    const total = await Tournament.countDocuments(query);

    res.status(200).json({
      success: true,
      data: tournaments,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get single tournament
export const getTournament = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id)
      .populate('createdBy', 'username email');

    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    res.status(200).json({
      success: true,
      data: tournament
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Update tournament
export const updateTournament = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this tournament'
      });
    }

    // Prevent updating certain fields
    const { createdBy, createdAt, ...updateData } = req.body;

    const updatedTournament = await Tournament.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: updatedTournament
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Delete tournament
export const deleteTournament = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this tournament'
      });
    }

    await tournament.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Update tournament status with validation
export const updateTournamentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this tournament'
      });
    }

    // Validate status transitions
    const validTransitions = {
      'draft': ['published', 'cancelled'],
      'published': ['draft', 'ongoing', 'cancelled'],
      'ongoing': ['completed', 'cancelled'],
      'completed': [], // No transitions from completed
      'cancelled': ['draft'] // Can restart from cancelled
    };

    if (!validTransitions[tournament.status] || !validTransitions[tournament.status].includes(status)) {
      return res.status(400).json({
        success: false,
        error: `Cannot transition from ${tournament.status} to ${status}`
      });
    }

    // Additional validation for specific status changes
    if (status === 'ongoing') {
      // Check if tournament has participants
      const participantCount = await TournamentParticipant.countDocuments({
        tournament: req.params.id,
        registrationStatus: 'registered'
      });

      if (participantCount < 2) {
        return res.status(400).json({
          success: false,
          error: 'Tournament needs at least 2 participants to start'
        });
      }
    }

    if (status === 'completed') {
      // Verify that matches exist and most are completed
      const totalMatches = await TournamentMatch.countDocuments({
        tournament: req.params.id
      });

      if (totalMatches === 0) {
        return res.status(400).json({
          success: false,
          error: 'Cannot complete tournament without any matches'
        });
      }
    }

    tournament.status = status;
    tournament.updatedAt = new Date();
    await tournament.save();

    res.status(200).json({
      success: true,
      data: tournament,
      message: `Tournament status updated to ${status}`
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Get tournaments by user with enhanced statistics
export const getUserTournaments = async (req, res) => {
  try {
    const tournaments = await Tournament.find({ createdBy: req.user._id })
      .sort({ createdAt: -1 });

    // Enhance each tournament with participant counts and match statistics
    const enhancedTournaments = await Promise.all(
      tournaments.map(async (tournament) => {
        // Get participant count
        const participantCount = await TournamentParticipant.countDocuments({
          tournament: tournament._id,
          registrationStatus: 'registered'
        });

        // Get match statistics
        const totalMatches = await TournamentMatch.countDocuments({
          tournament: tournament._id
        });

        const matchesCompleted = await TournamentMatch.countDocuments({
          tournament: tournament._id,
          status: 'completed'
        });

        // Get participants for the participants field
        const participants = await TournamentParticipant.find({
          tournament: tournament._id,
          registrationStatus: 'registered'
        })
        .populate('user', 'username')
        .select('_id teamName isSoloEntry user');

        return {
          ...tournament.toObject(),
          participantCount,
          totalMatches,
          matchesCompleted,
          participants: participants || []
        };
      })
    );

    res.status(200).json({
      success: true,
      data: enhancedTournaments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get tournament registrations/participants
export const getTournamentRegistrations = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to view registrations for this tournament'
      });
    }

    const participants = await TournamentParticipant.find({
      tournament: req.params.id
    })
    .populate('user', 'username email')
    .sort({ registrationDate: -1 });

    res.status(200).json(participants);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Update participant status
export const updateParticipantStatus = async (req, res) => {
  try {
    const { tournamentId, participantId } = req.params;
    const { status, finalPlacement, eliminatedIn } = req.body;

    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update participants for this tournament'
      });
    }

    // Build update object
    const updateData = {};
    if (status !== undefined) updateData.registrationStatus = status;
    if (finalPlacement !== undefined) updateData.finalPlacement = finalPlacement;
    if (eliminatedIn !== undefined) updateData.eliminatedIn = eliminatedIn;

    const participant = await TournamentParticipant.findByIdAndUpdate(
      participantId,
      updateData,
      { new: true }
    ).populate('user', 'username email');

    if (!participant) {
      return res.status(404).json({
        success: false,
        error: 'Participant not found'
      });
    }

    res.status(200).json({
      success: true,
      data: participant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Register for a tournament
const registerForTournament = asyncHandler(async (req, res) => {
  const { tournamentId } = req.params;
  const { teamName, gameDetails } = req.body;
  const userId = req.user._id;

  // Check if tournament exists
  const tournament = await Tournament.findById(tournamentId);
  if (!tournament) {
    res.status(404);
    throw new Error("Tournament not found");
  }

  // Check if user is already registered
  const existingRegistration = await TournamentParticipant.findOne({
    tournament: tournamentId,
    user: userId,
  });

  if (existingRegistration) {
    res.status(400);
    throw new Error("You are already registered for this tournament");
  }

  // Create new registration
  const registration = await TournamentParticipant.create({
    tournament: tournamentId,
    user: userId,
    teamName,
    gameDetails,
    registrationStatus: "registered",
  });

  res.status(201).json({
    success: true,
    data: registration,
  });
});

// Get tournament matches
export const getTournamentMatches = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    const matches = await TournamentMatch.find({ tournament: req.params.id })
      .sort({ round: 1, matchNumber: 1 });

    res.status(200).json({
      success: true,
      data: matches
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Create tournament matches (generate bracket)
export const createTournamentMatches = async (req, res) => {
  try {
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to manage this tournament'
      });
    }

    const { matches } = req.body;

    // Delete existing matches if any
    await TournamentMatch.deleteMany({ tournament: req.params.id });

    // Create new matches
    const createdMatches = await TournamentMatch.insertMany(
      matches.map(match => ({
        ...match,
        tournament: req.params.id
      }))
    );

    res.status(201).json({
      success: true,
      data: createdMatches
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Update match score
export const updateMatchScore = async (req, res) => {
  try {
    const { matchId } = req.params;
    const { score } = req.body;

    const match = await TournamentMatch.findById(matchId);

    if (!match) {
      return res.status(404).json({
        success: false,
        error: 'Match not found'
      });
    }

    const tournament = await Tournament.findById(match.tournament);

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this match'
      });
    }

    // Update scores
    if (score.team1 !== undefined) match.team1.score = score.team1;
    if (score.team2 !== undefined) match.team2.score = score.team2;

    // Determine winner if both scores are set
    if (match.team1.score !== undefined && match.team2.score !== undefined) {
      let winnerId = null;
      let loserId = null;
      
      if (match.team1.score > match.team2.score) {
        match.winner = match.team1.id;
        winnerId = match.team1.id;
        loserId = match.team2.id;
      } else if (match.team2.score > match.team1.score) {
        match.winner = match.team2.id;
        winnerId = match.team2.id;
        loserId = match.team1.id;
      }
      match.status = 'completed';
      match.endTime = new Date();

      // Update participant match statistics
      if (winnerId && loserId) {
        // For team tournaments, we need to update all team members' statistics
        const winnerParticipant = await TournamentParticipant.findById(winnerId);
        const loserParticipant = await TournamentParticipant.findById(loserId);
        
        if (winnerParticipant) {
          await TournamentParticipant.findByIdAndUpdate(winnerId, {
            $inc: { matchesWon: 1 }
          });
          
          // Update winner's user stats
          await User.findByIdAndUpdate(winnerParticipant.user, {
            $inc: { 
              tournamentsPlayed: 1,
              totalPoints: 10,
              availablePoints: 10
            }
          });
          
          // If it's a team tournament, update all team members' stats
          if (!winnerParticipant.isSoloEntry && winnerParticipant.teamMembers && winnerParticipant.teamMembers.length > 0) {
            const teamMemberIds = winnerParticipant.teamMembers.map(member => member.userId);
            // Update each team member's stats for the specific game
            for (const memberId of teamMemberIds) {
              await User.findByIdAndUpdate(
                memberId,
                { 
                  $inc: { 
                    tournamentsPlayed: 1,
                    totalPoints: 10,
                    availablePoints: 10
                  }
                }
              );
            }
          }
        }
        
        if (loserParticipant) {
          await TournamentParticipant.findByIdAndUpdate(loserId, {
            $inc: { matchesLost: 1 },
            eliminatedBy: winnerId
          });
          
          // Update loser's user stats
          await User.findByIdAndUpdate(loserParticipant.user, {
            $inc: { 
              tournamentsPlayed: 1
            }
          });
          
          // If it's a team tournament, update all team members' stats
          if (!loserParticipant.isSoloEntry && loserParticipant.teamMembers && loserParticipant.teamMembers.length > 0) {
            const teamMemberIds = loserParticipant.teamMembers.map(member => member.userId);
            // Update each team member's basic stats (matches played)
            for (const memberId of teamMemberIds) {
              await User.findByIdAndUpdate(
                memberId,
                { 
                  $inc: { 
                    tournamentsPlayed: 1
                  }
                }
              );
            }
          }
        }
      }
    }

    await match.save();

    res.status(200).json({
      success: true,
      data: match
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Schedule match
export const scheduleMatch = async (req, res) => {
  try {
    const { matchId } = req.params;
    const { scheduledTime } = req.body;

    const match = await TournamentMatch.findById(matchId);

    if (!match) {
      return res.status(404).json({
        success: false,
        error: 'Match not found'
      });
    }

    const tournament = await Tournament.findById(match.tournament);

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to schedule this match'
      });
    }

    match.scheduledTime = scheduledTime;
    match.status = 'scheduled';
    await match.save();

    res.status(200).json({
      success: true,
      data: match
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Create a single match
export const createMatch = async (req, res) => {
  try {
    const { tournamentId } = req.params;
    const { round, matchNumber, team1, team2, nextMatchId } = req.body;

    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to manage this tournament'
      });
    }

    // Check if match number already exists for this tournament
    const existingMatch = await TournamentMatch.findOne({
      tournament: tournamentId,
      matchNumber
    });

    if (existingMatch) {
      return res.status(400).json({
        success: false,
        error: 'Match number already exists for this tournament'
      });
    }

    const match = await TournamentMatch.create({
      tournament: tournamentId,
      round,
      matchNumber,
      team1,
      team2,
      nextMatchId,
      status: 'pending'
    });

    res.status(201).json({
      success: true,
      data: match
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Calculate and award points based on tournament results
export const calculateTournamentPoints = async (req, res) => {
  try {
    const { tournamentId } = req.params;
    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to calculate points for this tournament'
      });
    }

    // Get all completed matches
    const matches = await TournamentMatch.find({
      tournament: tournamentId,
      status: 'completed'
    });

    // Get all participants
    const participants = await TournamentParticipant.find({
      tournament: tournamentId,
      status: 'registered'
    }).populate('user');

    // Calculate points for each participant
    const participantStats = {};

    // Initialize participant stats
    participants.forEach(participant => {
      participantStats[participant._id] = {
        userId: participant.user._id,
        participantId: participant._id,
        wins: 0,
        losses: 0,
        points: 0,
        placement: 0
      };
    });

    // Calculate wins/losses from matches
    matches.forEach(match => {
      if (match.winner) {
        if (participantStats[match.team1.id]) {
          if (match.winner === match.team1.id) {
            participantStats[match.team1.id].wins++;
            participantStats[match.team1.id].points += 10; // 10 points per win
          } else {
            participantStats[match.team1.id].losses++;
          }
        }
        
        if (participantStats[match.team2.id]) {
          if (match.winner === match.team2.id) {
            participantStats[match.team2.id].wins++;
            participantStats[match.team2.id].points += 10; // 10 points per win
          } else {
            participantStats[match.team2.id].losses++;
          }
        }
      }
    });

    // Sort by performance to determine placement
    const sortedParticipants = Object.values(participantStats).sort((a, b) => {
      if (b.wins !== a.wins) return b.wins - a.wins;
      return a.losses - b.losses;
    });

    // Assign placement and bonus points
    sortedParticipants.forEach((participant, index) => {
      const placement = index + 1;
      participant.placement = placement;

      // Award placement bonus points
      if (placement === 1) {
        participant.points += 50; // 1st place bonus
      } else if (placement === 2) {
        participant.points += 30; // 2nd place bonus
      } else if (placement === 3) {
        participant.points += 20; // 3rd place bonus
      } else if (placement <= 5) {
        participant.points += 10; // Top 5 bonus
      }

      // Update participant points in database
      TournamentParticipant.findByIdAndUpdate(participant.participantId, {
        finalPlacement: placement,
        pointsEarned: participant.points,
        eliminatedIn: placement > 1 ? getEliminationRound(placement, participants.length) : null
      }).exec();

      // Update user total points - for team tournaments, award points to all team members
      const participantRecord = participants.find(p => p._id.toString() === participant.participantId);
      
      if (participantRecord.isSoloEntry) {
        // Solo tournament - award points to the individual player
        User.findByIdAndUpdate(participant.userId, {
          $inc: { 
            totalPoints: participant.points,
            availablePoints: participant.points
          }
        }).exec();
      } else {
        // Team tournament - award points to all team members
        const teamMemberIds = [participant.userId]; // Include team captain
        if (participantRecord.teamMembers && participantRecord.teamMembers.length > 0) {
          participantRecord.teamMembers.forEach(member => {
            if (!teamMemberIds.includes(member.userId.toString())) {
              teamMemberIds.push(member.userId);
            }
          });
        }
        
        // Award points to all team members
        teamMemberIds.forEach(memberId => {
          User.findByIdAndUpdate(memberId, {
            $inc: { 
              totalPoints: participant.points,
              availablePoints: participant.points
            }
          }).exec();
        });
      }
    });

    // Update tournament status
    tournament.status = 'completed';
    await tournament.save();

    res.status(200).json({
      success: true,
      data: {
        message: 'Points calculated and awarded successfully',
        standings: sortedParticipants
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get live tournament standings
export const getTournamentStandings = async (req, res) => {
  try {
    const { tournamentId } = req.params;
    
    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Get all participants with their stats
    const participants = await TournamentParticipant.find({
      tournament: tournamentId,
      status: 'registered'
    }).populate('user', 'username email');

    // Get all matches to calculate live stats
    const matches = await TournamentMatch.find({
      tournament: tournamentId
    });

    // Calculate live standings
    const standings = participants.map(participant => {
      const participantMatches = matches.filter(match => 
        match.team1.id === participant._id.toString() || 
        match.team2.id === participant._id.toString()
      );

      let wins = 0;
      let losses = 0;
      let currentPoints = participant.pointsEarned || 0;

      participantMatches.forEach(match => {
        if (match.status === 'completed' && match.winner) {
          if (match.winner === participant._id.toString()) {
            wins++;
          } else {
            losses++;
          }
        }
      });

      return {
        participant: {
          _id: participant._id,
          teamName: participant.teamName,
          user: participant.user,
          isSoloEntry: participant.isSoloEntry
        },
        wins,
        losses,
        matchesPlayed: wins + losses,
        winRate: wins + losses > 0 ? Math.round((wins / (wins + losses)) * 100) : 0,
        points: currentPoints,
        placement: participant.finalPlacement || 0
      };
    });

    // Sort by current performance
    standings.sort((a, b) => {
      if (b.wins !== a.wins) return b.wins - a.wins;
      if (a.losses !== b.losses) return a.losses - b.losses;
      return b.winRate - a.winRate;
    });

    res.status(200).json({
      success: true,
      data: {
        tournament: {
          _id: tournament._id,
          tournamentName: tournament.tournamentName,
          status: tournament.status,
          totalPrizePool: tournament.totalPrizePool,
          prizeDistribution: tournament.prizeDistribution
        },
        standings
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Generate different types of brackets
export const generateBracket = async (req, res) => {
  try {
    const { tournamentId } = req.params;
    const { bracketType } = req.body;

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Check if user is the tournament creator
    if (tournament.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to generate bracket for this tournament'
      });
    }

    const participants = await TournamentParticipant.find({
      tournament: tournamentId,
      status: 'registered'
    }).populate('user');

    if (participants.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Need at least 2 participants to generate bracket'
      });
    }

    let matches = [];

    switch (bracketType || tournament.bracketType) {
      case 'single':
        matches = generateSingleEliminationBracket(participants);
        break;
      case 'double':
        matches = generateDoubleEliminationBracket(participants);
        break;
      case 'roundrobin':
        matches = generateRoundRobinBracket(participants);
        break;
      default:
        return res.status(400).json({
          success: false,
          error: 'Unsupported bracket type'
        });
    }

    // Delete existing matches
    await TournamentMatch.deleteMany({ tournament: tournamentId });

    // Create new matches
    const createdMatches = await TournamentMatch.insertMany(
      matches.map(match => ({
        ...match,
        tournament: tournamentId
      }))
    );

    // Update tournament status
    tournament.status = 'ongoing';
    await tournament.save();

    res.status(201).json({
      success: true,
      data: createdMatches
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Helper function to generate single elimination bracket
function generateSingleEliminationBracket(participants) {
  const shuffled = [...participants].sort(() => Math.random() - 0.5);
  const matches = [];
  let matchId = 1;

  // Calculate number of rounds needed
  const totalRounds = Math.ceil(Math.log2(shuffled.length));
  
  // First round matches
  for (let i = 0; i < shuffled.length; i += 2) {
    matches.push({
      round: 1,
      matchNumber: matchId++,
      team1: {
        id: shuffled[i]._id.toString(),
        name: shuffled[i].isSoloEntry ? shuffled[i].user.username : shuffled[i].teamName
      },
      team2: shuffled[i + 1] ? {
        id: shuffled[i + 1]._id.toString(),
        name: shuffled[i + 1].isSoloEntry ? shuffled[i + 1].user.username : shuffled[i + 1].teamName
      } : {
        id: 'bye',
        name: 'BYE'
      },
      status: 'pending'
    });
  }

  // Generate subsequent rounds
  let previousRoundMatches = Math.ceil(shuffled.length / 2);
  for (let round = 2; round <= totalRounds; round++) {
    const matchesInRound = Math.ceil(previousRoundMatches / 2);
    for (let i = 0; i < matchesInRound; i++) {
      matches.push({
        round,
        matchNumber: matchId++,
        team1: { id: 'tbd', name: 'TBD' },
        team2: { id: 'tbd', name: 'TBD' },
        status: 'pending'
      });
    }
    previousRoundMatches = matchesInRound;
  }

  return matches;
}

// Helper function to generate double elimination bracket
function generateDoubleEliminationBracket(participants) {
  const shuffled = [...participants].sort(() => Math.random() - 0.5);
  const matches = [];
  let matchId = 1;

  // Winner's bracket first round
  for (let i = 0; i < shuffled.length; i += 2) {
    matches.push({
      round: 1,
      matchNumber: matchId++,
      bracketType: 'winners',
      team1: {
        id: shuffled[i]._id.toString(),
        name: shuffled[i].isSoloEntry ? shuffled[i].user.username : shuffled[i].teamName
      },
      team2: shuffled[i + 1] ? {
        id: shuffled[i + 1]._id.toString(),
        name: shuffled[i + 1].isSoloEntry ? shuffled[i + 1].user.username : shuffled[i + 1].teamName
      } : {
        id: 'bye',
        name: 'BYE'
      },
      status: 'pending'
    });
  }

  // Add placeholder matches for losers bracket and finals
  const totalRounds = Math.ceil(Math.log2(shuffled.length));
  
  // Winner's bracket subsequent rounds
  let previousMatches = Math.ceil(shuffled.length / 2);
  for (let round = 2; round <= totalRounds; round++) {
    const matchesInRound = Math.ceil(previousMatches / 2);
    for (let i = 0; i < matchesInRound; i++) {
      matches.push({
        round,
        matchNumber: matchId++,
        bracketType: 'winners',
        team1: { id: 'tbd', name: 'TBD' },
        team2: { id: 'tbd', name: 'TBD' },
        status: 'pending'
      });
    }
    previousMatches = matchesInRound;
  }

  // Loser's bracket matches (simplified)
  for (let round = 1; round <= totalRounds; round++) {
    matches.push({
      round,
      matchNumber: matchId++,
      bracketType: 'losers',
      team1: { id: 'tbd', name: 'TBD' },
      team2: { id: 'tbd', name: 'TBD' },
      status: 'pending'
    });
  }

  // Grand finals
  matches.push({
    round: totalRounds + 1,
    matchNumber: matchId++,
    bracketType: 'finals',
    team1: { id: 'tbd', name: 'TBD' },
    team2: { id: 'tbd', name: 'TBD' },
    status: 'pending'
  });

  return matches;
}

// Helper function to generate round robin bracket
function generateRoundRobinBracket(participants) {
  const matches = [];
  let matchId = 1;
  const totalRounds = participants.length - 1;

  for (let round = 1; round <= totalRounds; round++) {
    for (let i = 0; i < participants.length; i++) {
      for (let j = i + 1; j < participants.length; j++) {
        matches.push({
          round,
          matchNumber: matchId++,
          team1: {
            id: participants[i]._id.toString(),
            name: participants[i].isSoloEntry ? participants[i].user.username : participants[i].teamName
          },
          team2: {
            id: participants[j]._id.toString(),
            name: participants[j].isSoloEntry ? participants[j].user.username : participants[j].teamName
          },
          status: 'pending'
        });
      }
    }
  }

  return matches;
}

// Get tournament rewards dynamically
export const getTournamentRewards = async (req, res) => {
  try {
    const { tournamentId } = req.params;
    
    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      return res.status(404).json({
        success: false,
        error: 'Tournament not found'
      });
    }

    // Calculate dynamic rewards based on prize pool and participation
    const participants = await TournamentParticipant.countDocuments({
      tournament: tournamentId,
      status: 'registered'
    });

    const basePointRewards = {
      1: Math.floor(tournament.totalPrizePool * 0.1), // 10% of prize pool as points for 1st
      2: Math.floor(tournament.totalPrizePool * 0.06), // 6% for 2nd
      3: Math.floor(tournament.totalPrizePool * 0.04), // 4% for 3rd
    };

    // Participation rewards
    const participationPoints = Math.max(10, Math.floor(participants / 5));

    const rewards = {
      monetary: tournament.prizeDistribution,
      points: {
        placement: basePointRewards,
        participation: participationPoints,
        winBonus: 10 // Points per match win
      },
      achievements: [
        { name: 'Tournament Winner', condition: 'First Place', points: 100 },
        { name: 'Finalist', condition: 'Second Place', points: 50 },
        { name: 'Podium Finish', condition: 'Third Place', points: 25 },
        { name: 'Participant', condition: 'Tournament Completion', points: participationPoints }
      ]
    };

    res.status(200).json({
      success: true,
      data: {
        tournament: {
          _id: tournament._id,
          tournamentName: tournament.tournamentName,
          totalPrizePool: tournament.totalPrizePool,
          participants
        },
        rewards
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Helper function to determine elimination round based on placement
function getEliminationRound(placement, totalParticipants) {
  if (placement === 2) return 'Finals';
  if (placement <= 4) return 'Semi Finals';
  if (placement <= 8) return 'Quarter Finals';
  if (placement <= 16) return 'Round of 16';
  if (placement <= 32) return 'Round of 32';
  return 'Group Stage';
} 