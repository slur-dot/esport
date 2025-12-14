import express from 'express';
import {
  createTournament,
  getTournaments,
  getTournament,
  updateTournament,
  deleteTournament,
  updateTournamentStatus,
  getUserTournaments,
  getTournamentRegistrations,
  updateParticipantStatus,
  getTournamentMatches,
  createTournamentMatches,
  updateMatchScore,
  scheduleMatch,
  createMatch,
  calculateTournamentPoints,
  getTournamentStandings,
  generateBracket,
  getTournamentRewards
} from '../controllers/tournamentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getTournaments);

// Protected routes (require authentication)
router.use(protect);

// User-specific routes (must come before parameterized routes)
router.get('/user/tournaments', getUserTournaments);

// Tournament CRUD operations
router.post('/', createTournament);
router.get('/:id', getTournament);
router.put('/:id', updateTournament);
router.delete('/:id', deleteTournament);
router.patch('/:id/status', updateTournamentStatus);

// Registration management routes
router.get('/:id/registrations', getTournamentRegistrations);
router.patch('/:tournamentId/registrations/:participantId', updateParticipantStatus);

// Match management routes
router.get('/:id/matches', getTournamentMatches);
router.post('/:id/matches', createTournamentMatches);
router.post('/:tournamentId/match', createMatch);
router.put('/matches/:matchId/score', updateMatchScore);
router.put('/matches/:matchId/schedule', scheduleMatch);

// Enhanced tournament features
router.post('/:tournamentId/calculate-points', calculateTournamentPoints);
router.get('/:tournamentId/standings', getTournamentStandings);
router.post('/:tournamentId/generate-bracket', generateBracket);
router.get('/:tournamentId/rewards', getTournamentRewards);

export default router; 