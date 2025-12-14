import mongoose from 'mongoose';

const teamMemberSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isValidated: {
    type: Boolean,
    default: false
  }
});

const tournamentParticipantSchema = new mongoose.Schema({
  tournament: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tournament',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isSoloEntry: {
    type: Boolean,
    default: false
  },
  teamName: {
    type: String,
    required: function() {
      return !this.isSoloEntry;
    }
  },
  teamMembers: [teamMemberSchema],
  gameId: {
    type: String,
    required: true
  },
  rank: String,
  preferredRegion: {
    type: String,
    required: true,
    enum: ['na-east', 'na-west', 'eu', 'asia', 'oce']
  },
  contactEmail: {
    type: String,
    required: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  discordHandle: {
    type: String,
    required: true
  },
  phoneNumber: String,
  rulesAgreed: {
    type: Boolean,
    required: true,
    default: false
  },
  dataConsent: {
    type: Boolean,
    required: true,
    default: false
  },
  paymentAgreed: {
    type: Boolean,
    required: true,
    default: false
  },
  checkInAgreed: {
    type: Boolean,
    required: true,
    default: false
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['paypal', 'stripe', 'crypto'],
    required: true
  },
  paymentId: String,
  registrationStatus: {
    type: String,
    enum: ['registered', 'checked-in', 'disqualified', 'withdrawn'],
    default: 'registered'
  },
  registrationDate: {
    type: Date,
    default: Date.now
  },
  checkInDate: Date,
  twoFactorEnabled: {
    type: Boolean,
    default: false
  },
  // Game-specific IDs
  steamId: String,
  riotId: String,
  riotTag: String,
  leagueOfLegendsId: String,
  dota2Id: String,
  apexId: String,
  fortniteId: String,
  rocketLeagueId: String,
  overwatchId: String,
  // Tournament performance tracking
  pointsEarned: {
    type: Number,
    default: 0
  },
  finalPlacement: {
    type: Number,
    default: 0
  },
  matchesWon: {
    type: Number,
    default: 0
  },
  matchesLost: {
    type: Number,
    default: 0
  },
  eliminatedIn: {
    type: String // e.g., "Quarter Finals", "Semi Finals"
  },
  eliminatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TournamentParticipant'
  }
});

// Indexes for efficient querying
tournamentParticipantSchema.index({ tournament: 1, user: 1 }, { unique: true });
tournamentParticipantSchema.index({ tournament: 1, teamName: 1 }, { unique: true, sparse: true });
tournamentParticipantSchema.index({ user: 1, registrationStatus: 1 });

const TournamentParticipant = mongoose.model('TournamentParticipant', tournamentParticipantSchema);

export default TournamentParticipant; 