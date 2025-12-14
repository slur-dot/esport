import express from 'express';
import {
  registerForTournament,
  getRegistrationStatus,
  checkIn,
  getTournamentRegistrations,
  updateRegistrationStatus,
  validateTeamMember,
  finalizePaidRegistration,
  getUserParticipatedTournaments
} from '../controllers/tournamentRegistrationController.js';
import { protect } from '../middleware/authMiddleware.js';
import { createStripeCheckoutSession } from '../services/stripeService.js';

const router = express.Router();

// All routes are protected (require authentication)
router.use(protect);

// Registration routes
router.post('/:id/register', registerForTournament);
router.post('/:id/registration/finalize', finalizePaidRegistration);
router.post('/:id/validate-member', validateTeamMember);
router.get('/:id/registration', getRegistrationStatus);
router.patch('/:id/registration/checkin', checkIn);

// Payments
router.post('/:id/payments/stripe/checkout-session', protect, createStripeCheckoutSession);

// User tournament participation
router.get('/user/participated', getUserParticipatedTournaments);

// Admin routes
router.get('/:id/registrations', getTournamentRegistrations);
router.patch('/:id/registrations/:registrationId', updateRegistrationStatus);

export default router; 