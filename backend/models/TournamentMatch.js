import mongoose from 'mongoose';

const tournamentMatchSchema = new mongoose.Schema({
  tournament: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tournament',
    required: true
  },
  round: {
    type: Number,
    required: true
  },
  matchNumber: {
    type: Number,
    required: true
  },
  team1: {
    id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TournamentParticipant'
    },
    name: String,
    score: {
      type: Number,
      default: 0
    }
  },
  team2: {
    id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TournamentParticipant'
    },
    name: String,
    score: {
      type: Number,
      default: 0
    }
  },
  winner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TournamentParticipant'
  },
  nextMatchId: String,
  bracketType: {
    type: String,
    enum: ['winners', 'losers', 'finals', 'standard'],
    default: 'standard'
  },
  status: {
    type: String,
    enum: ['pending', 'scheduled', 'in_progress', 'completed', 'forfeit'],
    default: 'pending'
  },
  scheduledTime: Date,
  startTime: Date,
  endTime: Date,
  mapPlayed: String,
  notes: String
}, {
  timestamps: true
});

// Ensure unique match numbers within a tournament
tournamentMatchSchema.index({ tournament: 1, matchNumber: 1 }, { unique: true });

const TournamentMatch = mongoose.model('TournamentMatch', tournamentMatchSchema);

export default TournamentMatch; 