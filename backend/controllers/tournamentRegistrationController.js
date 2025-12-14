import Tournament from '../models/Tournament.js';
import TournamentParticipant from '../models/TournamentParticipant.js';
import TournamentMatch from '../models/TournamentMatch.js';
import User from '../models/User.js';
import asyncHandler from 'express-async-handler';
import TemporaryRegistration from '../models/TemporaryRegistration.js';
import Stripe from 'stripe';

// @desc    Register for a tournament
// @route   POST /api/tournaments/:id/register
// @access  Private
export const registerForTournament = asyncHandler(async (req, res) => {
  const tournamentId = req.params.id;
  const userId = req.user._id;

  // Ensure user is authenticated (additional check)
  if (!userId) {
    res.status(401);
    throw new Error('You must be signed in to register for tournaments');
  }

  // Check if tournament exists
  const tournament = await Tournament.findById(tournamentId);
  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }

  // Helper function to validate game-specific fields
  const validateGameSpecificFields = (gameTitle, fields) => {
    const validationErrors = [];
    
    switch (gameTitle) {
      case 'csgo':
        if (!fields.steamId) validationErrors.push('Steam ID is required for Counter-Strike tournaments');
        break;
      case 'valorant':
        if (!fields.riotId) validationErrors.push('Riot ID is required for Valorant tournaments');
        if (!fields.riotTag) validationErrors.push('Riot Tag is required for Valorant tournaments');
        break;
      case 'lol':
        if (!fields.leagueOfLegendsId) validationErrors.push('League of Legends ID is required for LoL tournaments');
        break;
      case 'dota2':
        if (!fields.dota2Id) validationErrors.push('Dota 2 ID is required for Dota 2 tournaments');
        break;
      case 'apex':
        if (!fields.apexId) validationErrors.push('Apex Legends ID is required for Apex tournaments');
        break;
      case 'fortnite':
        if (!fields.fortniteId) validationErrors.push('Fortnite ID is required for Fortnite tournaments');
        break;
      case 'rocketleague':
        if (!fields.rocketLeagueId) validationErrors.push('Rocket League ID is required for Rocket League tournaments');
        break;
      case 'overwatch2':
        if (!fields.overwatchId) validationErrors.push('Overwatch ID is required for Overwatch tournaments');
        break;
    }
    
    return validationErrors;
  };

  // Check if user is already registered
  const existingRegistration = await TournamentParticipant.findOne({
    tournament: tournamentId,
    user: userId
  });

  if (existingRegistration) {
    res.status(400);
    throw new Error('You are already registered for this tournament');
  }

  // Check if team name is already taken (for team registrations)
  if (!req.body.isSoloEntry) {
    const existingTeam = await TournamentParticipant.findOne({
      tournament: tournamentId,
      teamName: req.body.teamName
    });

    if (existingTeam) {
      res.status(400);
      throw new Error('Team name is already taken');
    }
  }

  // Extract and structure the registration data
  const {
    teamName,
    teamMembers = [],
    isSoloEntry,
    gameId,
    rank,
    preferredRegion,
    contactEmail,
    discordHandle,
    phoneNumber,
    rulesAgreed,
    dataConsent,
    paymentAgreed,
    checkInAgreed,
    paymentMethod,
    twoFactorEnabled,
    // Game-specific fields
    steamId,
    riotId,
    riotTag,
    leagueOfLegendsId,
    dota2Id,
    apexId,
    fortniteId,
    rocketLeagueId,
    overwatchId,
    ...otherFields
  } = req.body;

  // Validate tournament type requirements
  if (tournament.teamType === 'team') {
    // Team tournaments require team registration
    if (isSoloEntry) {
      res.status(400);
      throw new Error('Solo registration is not allowed for team tournaments');
    }
    if (!teamName || !teamName.trim()) {
      res.status(400);
      throw new Error('Team name is required for team tournaments');
    }
    if (!teamMembers || teamMembers.length === 0) {
      res.status(400);
      throw new Error('At least one team member is required for team tournaments');
    }
    // Validate team members are properly validated
    const incompleteMembers = teamMembers.some(member => 
      !member.username || !member.username.trim() || 
      !member.userId || !member.isValidated
    );
    if (incompleteMembers) {
      res.status(400);
      throw new Error('All team members must have a valid username and be validated');
    }

    // Verify all team member user IDs exist in database
    const memberUserIds = teamMembers.map(member => member.userId);
    const existingUsers = await User.find({ _id: { $in: memberUserIds } });
    if (existingUsers.length !== memberUserIds.length) {
      res.status(400);
      throw new Error('One or more team members could not be found');
    }

    // Check if any team members are already registered for this tournament
    const existingMemberRegistrations = await TournamentParticipant.find({
      tournament: tournamentId,
      user: { $in: memberUserIds }
    });
    if (existingMemberRegistrations.length > 0) {
      res.status(400);
      throw new Error('One or more team members are already registered for this tournament');
    }
  } else if (tournament.teamType === 'individual') {
    // Individual tournaments require solo registration
    if (!isSoloEntry) {
      res.status(400);
      throw new Error('Team registration is not allowed for individual tournaments');
    }
  }

  // Validate game-specific fields
  const gameSpecificFields = {
    steamId, riotId, riotTag, leagueOfLegendsId, dota2Id,
    apexId, fortniteId, rocketLeagueId, overwatchId
  };
  
  const validationErrors = validateGameSpecificFields(tournament.gameTitle, gameSpecificFields);
  if (validationErrors.length > 0) {
    res.status(400);
    throw new Error(validationErrors.join(', '));
  }

  // Enforce payment requirements for tournaments with a registration fee
  if (tournament.registrationFee && Number(tournament.registrationFee) > 0) {
    if (!paymentAgreed) {
      res.status(400);
      throw new Error('You must agree to pay the registration fee to register for this tournament');
    }
    if (!paymentMethod || typeof paymentMethod !== 'string' || paymentMethod.trim().length === 0) {
      res.status(400);
      throw new Error('Payment method is required for paid tournaments');
    }
  }

  // If tournament is paid, do not finalize until payment is confirmed
  if (tournament.registrationFee && Number(tournament.registrationFee) > 0) {
    // Store a temporary registration to be finalized after payment success
    const temp = await TemporaryRegistration.create({
      tournament: tournamentId,
      user: userId,
      formData: {
        teamName: tournament.teamType === 'team' ? teamName : undefined,
        teamMembers: tournament.teamType === 'team' ? teamMembers : [],
        isSoloEntry: tournament.teamType === 'individual',
        gameId,
        rank,
        preferredRegion,
        contactEmail,
        discordHandle,
        phoneNumber,
        rulesAgreed,
        dataConsent,
        paymentAgreed,
        checkInAgreed,
        paymentMethod,
        twoFactorEnabled,
        ...(steamId && { steamId }),
        ...(riotId && { riotId }),
        ...(riotTag && { riotTag }),
        ...(leagueOfLegendsId && { leagueOfLegendsId }),
        ...(dota2Id && { dota2Id }),
        ...(apexId && { apexId }),
        ...(fortniteId && { fortniteId }),
        ...(rocketLeagueId && { rocketLeagueId }),
        ...(overwatchId && { overwatchId }),
        ...otherFields
      }
    });

    return res.status(202).json({
      success: true,
      requiresPayment: true,
      temporaryRegistrationId: temp._id,
      message: 'Payment required. Proceed to payment to complete registration.'
    });
  }

  // Create registration immediately for free tournaments
  const registration = await TournamentParticipant.create({
    tournament: tournamentId,
    user: userId,
    teamName: tournament.teamType === 'team' ? teamName : undefined,
    teamMembers: tournament.teamType === 'team' ? teamMembers : [],
    isSoloEntry: tournament.teamType === 'individual',
    gameId,
    rank,
    preferredRegion,
    contactEmail,
    discordHandle,
    phoneNumber,
    rulesAgreed,
    dataConsent,
    paymentAgreed,
    checkInAgreed,
    paymentMethod,
    twoFactorEnabled,
    // Store game-specific details as additional fields if needed
    ...(steamId && { steamId }),
    ...(riotId && { riotId }),
    ...(riotTag && { riotTag }),
    ...(leagueOfLegendsId && { leagueOfLegendsId }),
    ...(dota2Id && { dota2Id }),
    ...(apexId && { apexId }),
    ...(fortniteId && { fortniteId }),
    ...(rocketLeagueId && { rocketLeagueId }),
    ...(overwatchId && { overwatchId }),
    ...otherFields
  });

  res.status(201).json(registration);
});
// @desc    Finalize registration after successful payment
// @route   POST /api/tournaments/:id/registration/finalize
// @access  Private
export const finalizePaidRegistration = asyncHandler(async (req, res) => {
  const tournamentId = req.params.id;
  const userId = req.user._id;
  const { temporaryRegistrationId, paymentProvider, paymentId, checkoutSessionId } = req.body;

  // Idempotency: if a registration already exists for this user/tournament, return it
  const existing = await TournamentParticipant.findOne({ tournament: tournamentId, user: userId });
  if (existing) {
    return res.status(200).json({ success: true, data: existing });
  }

  if (!temporaryRegistrationId) {
    res.status(400);
    throw new Error('temporaryRegistrationId is required');
  }

  const temp = await TemporaryRegistration.findById(temporaryRegistrationId);
  if (!temp || temp.user.toString() !== userId.toString() || temp.tournament.toString() !== tournamentId.toString()) {
    res.status(400);
    throw new Error('Temporary registration not found or does not belong to user/tournament');
  }

  // Ensure tournament still exists
  const tournament = await Tournament.findById(tournamentId);
  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }

  // If Stripe checkoutSessionId is provided, verify payment status with Stripe (no webhooks flow)
  let verifiedPaymentId = paymentId;
  let verifiedPaymentMethod = paymentProvider || temp.formData.paymentMethod || 'stripe';

  if (checkoutSessionId) {
    if (!process.env.STRIPE_SECRET_KEY) {
      res.status(500);
      throw new Error('Stripe is not configured on the server');
    }
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });
    const session = await stripe.checkout.sessions.retrieve(checkoutSessionId, { expand: ['payment_intent'] });
    if (!session || session.payment_status !== 'paid') {
      res.status(400);
      throw new Error('Payment not completed');
    }
    // Validate metadata integrity
    const meta = session.metadata || {};
    if (
      !meta.temporaryRegistrationId ||
      meta.temporaryRegistrationId !== temporaryRegistrationId.toString() ||
      !meta.tournamentId || meta.tournamentId !== tournamentId.toString() ||
      !meta.userId || meta.userId !== userId.toString()
    ) {
      res.status(400);
      throw new Error('Metadata validation failed');
    }
    // Optionally validate amount and currency
    // const tournament = await Tournament.findById(tournamentId);
    // if (session.amount_total !== Math.round(Number(tournament.registrationFee) * 100) || session.currency !== 'usd') {
    //   res.status(400);
    //   throw new Error('Amount or currency mismatch');
    // }

    verifiedPaymentId = (session.payment_intent && typeof session.payment_intent === 'object')
      ? session.payment_intent.id
      : (session.payment_intent || session.id);
    verifiedPaymentMethod = 'stripe';
  }

  // Create final registration with completed payment
  const registration = await TournamentParticipant.create({
    tournament: tournamentId,
    user: userId,
    paymentStatus: 'completed',
    paymentMethod: verifiedPaymentMethod,
    paymentId: verifiedPaymentId,
    ...temp.formData
  });

  // Clean up temp record
  await temp.deleteOne();

  res.status(201).json({ success: true, data: registration });
});


// @desc    Get tournament registration status
// @route   GET /api/tournaments/:id/registration
// @access  Private
export const getRegistrationStatus = asyncHandler(async (req, res) => {
  const tournamentId = req.params.id;
  const userId = req.user._id;

  const registration = await TournamentParticipant.findOne({
    tournament: tournamentId,
    user: userId
  });

  if (!registration) {
    res.status(404);
    throw new Error('Registration not found');
  }

  res.json(registration);
});

// @desc    Update registration status (check-in)
// @route   PATCH /api/tournaments/:id/registration/checkin
// @access  Private
export const checkIn = asyncHandler(async (req, res) => {
  const tournamentId = req.params.id;
  const userId = req.user._id;

  const registration = await TournamentParticipant.findOne({
    tournament: tournamentId,
    user: userId
  });

  if (!registration) {
    res.status(404);
    throw new Error('Registration not found');
  }

  // Check if tournament has started
  const tournament = await Tournament.findById(tournamentId);
  const checkInStartTime = new Date(tournament.startDate);
  checkInStartTime.setMinutes(checkInStartTime.getMinutes() - tournament.checkInWindow);

  if (new Date() < checkInStartTime) {
    res.status(400);
    throw new Error('Check-in is not yet available');
  }

  if (new Date() > new Date(tournament.startDate)) {
    res.status(400);
    throw new Error('Tournament has already started');
  }

  registration.registrationStatus = 'checked-in';
  registration.checkInDate = new Date();
  await registration.save();

  res.json(registration);
});

// @desc    Get all registrations for a tournament
// @route   GET /api/tournaments/:id/registrations
// @access  Private (Admin only)
export const getTournamentRegistrations = asyncHandler(async (req, res) => {
  const tournamentId = req.params.id;

  // Check if user is tournament organizer
  const tournament = await Tournament.findById(tournamentId);
  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }

  if (tournament.createdBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to view registrations');
  }

  const registrations = await TournamentParticipant.find({ tournament: tournamentId })
    .populate('user', 'username email')
    .sort({ registrationDate: -1 });

  res.json(registrations);
});

// @desc    Update registration status (admin only)
// @route   PATCH /api/tournaments/:id/registrations/:registrationId
// @access  Private (Admin only)
export const updateRegistrationStatus = asyncHandler(async (req, res) => {
  const { registrationId } = req.params;
  const { status } = req.body;

  // Check if user is tournament organizer
  const registration = await TournamentParticipant.findById(registrationId);
  if (!registration) {
    res.status(404);
    throw new Error('Registration not found');
  }

  const tournament = await Tournament.findById(registration.tournament);
  if (tournament.createdBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update registration');
  }

  registration.registrationStatus = status;
  await registration.save();

  res.json(registration);
});

// @desc    Validate team member for tournament registration
// @route   POST /api/tournaments/:id/validate-member
// @access  Private
export const validateTeamMember = asyncHandler(async (req, res) => {
  const tournamentId = req.params.id;
  const { username } = req.body;

  // Ensure user is authenticated
  if (!req.user._id) {
    res.status(401);
    throw new Error('You must be signed in to validate team members');
  }

  // Check if tournament exists
  const tournament = await Tournament.findById(tournamentId);
  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }

  // Find user by username
  const user = await User.findOne({ username: username.trim() });
  if (!user) {
    res.status(400);
    throw new Error('User not found');
  }

  // Check if user is already registered for this tournament
  const existingRegistration = await TournamentParticipant.findOne({
    tournament: tournamentId,
    user: user._id
  });

  if (existingRegistration) {
    res.status(400);
    throw new Error('This user is already registered for this tournament');
  }

  // Check if user is the same as the person registering
  if (user._id.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error('You cannot add yourself as a team member');
  }

  res.status(200).json({
    success: true,
    message: 'User found and available',
    user: {
      _id: user._id,
      username: user.username,
      email: user.email
    }
  });
});

// @desc    Get user's participated tournaments with full details
// @route   GET /api/tournaments/user/participated
// @access  Private
export const getUserParticipatedTournaments = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  try {
    // Get all tournaments the user has participated in
    const participations = await TournamentParticipant.find({ user: userId })
      .populate({
        path: 'tournament',
        populate: {
          path: 'createdBy',
          select: 'username email'
        }
      })
      .sort({ registrationDate: -1 });

    console.log(`Found ${participations.length} participations for user ${userId}`);
    
    // Filter out participations with null tournaments first
    const validParticipations = participations.filter(p => p.tournament && p.tournament._id);
    console.log(`${validParticipations.length} participations have valid tournaments`);

    // Enhanced tournament data with additional details
    const tournamentDetails = await Promise.all(
      validParticipations.map(async (participation) => {
        const tournament = participation.tournament;
        const tournamentId = tournament._id;

        // Get total participants count
        let totalParticipants = 0;
        try {
          totalParticipants = await TournamentParticipant.countDocuments({
            tournament: tournamentId,
            registrationStatus: 'registered'
          });
        } catch (err) {
          console.error('Error counting participants:', err);
          totalParticipants = 0;
        }

        // For team tournaments, we need to find matches by team name since all team members share the same team
        let matchQuery;
        if (participation.isSoloEntry) {
          // For solo entries, match by participation ID
          matchQuery = {
            tournament: tournamentId,
            $or: [
              { 'team1.id': participation._id },
              { 'team2.id': participation._id }
            ]
          };
        } else {
          // For team entries, match by team name
          matchQuery = {
            tournament: tournamentId,
            $or: [
              { 'team1.name': participation.teamName },
              { 'team2.name': participation.teamName }
            ]
          };
        }

        let userMatches = [];
        try {
          userMatches = await TournamentMatch.find(matchQuery)
            .sort({ round: 1, matchNumber: 1 });
        } catch (err) {
          console.error('Error fetching user matches:', err);
          userMatches = [];
        }

        // Get next upcoming match
        let nextMatch = null;
        const ongoingMatches = userMatches.filter(match => 
          match.status === 'pending' || match.status === 'scheduled'
        );
        if (ongoingMatches.length > 0) {
          nextMatch = ongoingMatches[0];
        }

        // Calculate user's tournament statistics
        const completedMatches = userMatches.filter(match => match.status === 'completed');
        let wonMatches;
        
        if (participation.isSoloEntry) {
          wonMatches = completedMatches.filter(match => 
            match.winner && match.winner.toString() === participation._id.toString()
          );
        } else {
          // For team tournaments, check if the team won by team name or find the team's participation record
          wonMatches = completedMatches.filter(match => {
            if (!match.winner) return false;
            // Try to match by team name first
            const isTeam1 = match.team1.name === participation.teamName;
            const isTeam2 = match.team2.name === participation.teamName;
            if (isTeam1 && match.team1.id === match.winner.toString()) return true;
            if (isTeam2 && match.team2.id === match.winner.toString()) return true;
            return false;
          });
        }

        // Get complete team information for team tournaments
        let teamMembers = [];
        if (!participation.isSoloEntry && participation.teamMembers && participation.teamMembers.length > 0) {
          // Populate team member details
          try {
            teamMembers = await Promise.all(
              participation.teamMembers.map(async (member) => {
                try {
                  const memberUser = await User.findById(member.userId).select('username email');
                  return {
                    ...member.toObject(),
                    user: memberUser
                  };
                } catch (err) {
                  console.error('Error fetching team member:', err);
                  return {
                    ...member.toObject(),
                    user: null
                  };
                }
              })
            );
          } catch (err) {
            console.error('Error fetching team members:', err);
            teamMembers = [];
          }
        }

        // Determine final placement
        let finalPlacement = participation.finalPlacement || null;
        let placementText = 'In Progress';
        
        if (tournament.status === 'completed') {
          if (finalPlacement) {
            const suffix = getOrdinalSuffix(finalPlacement);
            placementText = `${finalPlacement}${suffix} Place`;
          } else {
            placementText = 'Participated';
          }
        } else if (tournament.status === 'ongoing') {
          if (participation.eliminatedIn) {
            placementText = `Eliminated in ${participation.eliminatedIn}`;
          } else {
            placementText = 'Still Active';
          }
        } else if (tournament.status === 'cancelled') {
          placementText = 'Tournament Cancelled';
        }

        // Calculate earnings (if any)
        let earnings = 0;
        if (tournament.status === 'completed' && finalPlacement && tournament.prizeDistribution) {
          const prizeInfo = tournament.prizeDistribution.find(p => 
            parseInt(p.place) === finalPlacement
          );
          if (prizeInfo) {
            earnings = prizeInfo.amount;
          }
        }

        return {
          tournament: {
            _id: tournament._id,
            tournamentName: tournament.tournamentName,
            gameTitle: tournament.gameTitle,
            startDate: tournament.startDate,
            endDate: tournament.endDate,
            status: tournament.status,
            totalPrizePool: tournament.totalPrizePool,
            bracketType: tournament.bracketType,
            maxParticipants: tournament.maxParticipants,
            organizerName: tournament.organizerName,
            createdBy: tournament.createdBy
          },
          participation: {
            _id: participation._id,
            teamName: participation.teamName,
            isSoloEntry: participation.isSoloEntry,
            registrationDate: participation.registrationDate,
            registrationStatus: participation.registrationStatus,
            checkInDate: participation.checkInDate,
            pointsEarned: participation.pointsEarned,
            finalPlacement: participation.finalPlacement,
            eliminatedIn: participation.eliminatedIn,
            eliminatedBy: participation.eliminatedBy,
            teamMembers: teamMembers
          },
          stats: {
            totalParticipants,
            matchesPlayed: completedMatches.length,
            matchesWon: wonMatches.length,
            matchesLost: completedMatches.length - wonMatches.length,
            winRate: completedMatches.length > 0 ? Math.round((wonMatches.length / completedMatches.length) * 100) : 0,
            placementText,
            earnings
          },
          nextMatch: nextMatch ? {
            _id: nextMatch._id,
            round: nextMatch.round,
            matchNumber: nextMatch.matchNumber,
            scheduledTime: nextMatch.scheduledTime,
            status: nextMatch.status,
            opponent: {
              id: participation.isSoloEntry 
                ? (nextMatch.team1.id.toString() === participation._id.toString() 
                    ? nextMatch.team2.id 
                    : nextMatch.team1.id)
                : (nextMatch.team1.name === participation.teamName 
                    ? nextMatch.team2.id 
                    : nextMatch.team1.id),
              name: participation.isSoloEntry
                ? (nextMatch.team1.id.toString() === participation._id.toString() 
                    ? nextMatch.team2.name 
                    : nextMatch.team1.name)
                : (nextMatch.team1.name === participation.teamName 
                    ? nextMatch.team2.name 
                    : nextMatch.team1.name)
            }
          } : null,
          matchHistory: userMatches.map(match => {
            let userWon = false;
            if (match.winner) {
              if (participation.isSoloEntry) {
                userWon = match.winner.toString() === participation._id.toString();
              } else {
                // For team tournaments, check if user's team won
                const isTeam1 = match.team1.name === participation.teamName;
                const isTeam2 = match.team2.name === participation.teamName;
                if (isTeam1 && match.team1.id === match.winner.toString()) userWon = true;
                if (isTeam2 && match.team2.id === match.winner.toString()) userWon = true;
              }
            }
            
            return {
              _id: match._id,
              round: match.round,
              matchNumber: match.matchNumber,
              scheduledTime: match.scheduledTime,
              startTime: match.startTime,
              endTime: match.endTime,
              status: match.status,
              team1: match.team1,
              team2: match.team2,
              winner: match.winner,
              isUserMatch: true,
              userWon: userWon
            };
          })
        };
      })
    );

    res.json({
      success: true,
      data: tournamentDetails
    });

  } catch (error) {
    console.error('Error fetching user tournaments:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Helper function to get ordinal suffix
const getOrdinalSuffix = (num) => {
  const j = num % 10;
  const k = num % 100;
  if (j === 1 && k !== 11) {
    return 'st';
  }
  if (j === 2 && k !== 12) {
    return 'nd';
  }
  if (j === 3 && k !== 13) {
    return 'rd';
  }
  return 'th';
}; 