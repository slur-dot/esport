import Stripe from 'stripe';
import asyncHandler from 'express-async-handler';
import TemporaryRegistration from '../models/TemporaryRegistration.js';
import Tournament from '../models/Tournament.js';

export const createStripeCheckoutSession = asyncHandler(async (req, res) => {
  const tournamentId = req.params.id;
  const userId = req.user._id;
  const { temporaryRegistrationId } = req.body;

  if (!process.env.STRIPE_SECRET_KEY) {
    res.status(500);
    throw new Error('Stripe is not configured on the server');
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2024-06-20',
  });

  if (!temporaryRegistrationId) {
    res.status(400);
    throw new Error('temporaryRegistrationId is required');
  }

  const temp = await TemporaryRegistration.findById(temporaryRegistrationId);
  if (!temp || temp.user.toString() !== userId.toString() || temp.tournament.toString() !== tournamentId.toString()) {
    res.status(400);
    throw new Error('Temporary registration not found or does not belong to user/tournament');
  }

  const tournament = await Tournament.findById(tournamentId);
  if (!tournament) {
    res.status(404);
    throw new Error('Tournament not found');
  }

  const amount = Math.round(Number(tournament.registrationFee || 0) * 100);
  if (!amount || amount <= 0) {
    res.status(400);
    throw new Error('Invalid tournament fee');
  }

  const successUrl = `${process.env.FRONTEND_URL}/tournaments/payment-success?tournamentId=${tournamentId}&tempId=${temporaryRegistrationId}&provider=stripe&session_id={CHECKOUT_SESSION_ID}`;
  const cancelUrl = `${process.env.FRONTEND_URL}/tournaments?tournamentId=${tournamentId}`;

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          unit_amount: amount,
          product_data: {
            name: `Registration fee - ${tournament.tournamentName || 'Tournament'}`,
            metadata: {
              tournamentId: tournamentId.toString(),
            },
          },
        },
        quantity: 1,
      },
    ],
    metadata: {
      tournamentId: tournamentId.toString(),
      userId: userId.toString(),
      temporaryRegistrationId: temporaryRegistrationId.toString(),
    },
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  res.json({ id: session.id, url: session.url });
});


