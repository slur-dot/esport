import mongoose from 'mongoose';

const prizeDistributionSchema = new mongoose.Schema({
  place: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  }
});

const shippingAddressSchema = new mongoose.Schema({
  address1: String,
  city: String,
  state: String,
  postalCode: String,
  country: String
});

const tournamentSchema = new mongoose.Schema({
  // Basic Details
  tournamentName: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 60
  },
  gameTitle: {
    type: String,
    required: true,
    enum: ['valorant', 'csgo', 'dota2', 'lol', 'fortnite', 'apex', 'rocketleague', 'overwatch2']
  },
  shortDescription: {
    type: String,
    required: true,
    maxlength: 120
  },
  fullDescription: {
    type: String,
    required: true,
    minlength: 50
  },
  bracketType: {
    type: String,
    required: true,
    enum: ['single', 'double', 'roundrobin', 'swiss', 'custom']
  },
  teamType: {
    type: String,
    required: true,
    enum: ['team', 'individual']
  },
  maxParticipants: {
    type: Number,
    required: true,
    min: 2
  },
  seedingMethod: {
    type: String,
    required: true,
    enum: ['random', 'manual', 'ranking']
  },
  registrationType: {
    type: String,
    required: true,
    enum: ['open', 'invite']
  },
  registrationFee: {
    type: Number,
    required: true,
    min: 0
  },
  refundPolicy: String,
  registrationDeadline: {
    type: Date,
    required: true
  },

  // Scheduling
  startDate: {
    type: Date,
    required: true
  },
  startTime: {
    type: String,
    required: true
  },
  timeZone: {
    type: String,
    required: true
  },
  checkInWindow: {
    type: Number,
    required: true,
    min: 5
  },
  matchDuration: {
    type: Number,
    required: true,
    min: 10
  },
  mapPool: [{
    type: String,
    required: true
  }],

  // Prize Details
  totalPrizePool: {
    type: Number,
    required: true,
    min: 0
  },
  prizeDistribution: [prizeDistributionSchema],
  sponsorName: String,
  sponsorLogo: String,
  physicalPrizes: {
    type: Boolean,
    default: false
  },
  shippingAddress: shippingAddressSchema,

  // Contact Information
  organizerName: {
    type: String,
    required: true
  },
  organizerEmail: {
    type: String,
    required: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  discordLink: String,
  supportContact: {
    type: String,
    required: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },

  // Metadata
  status: {
    type: String,
    enum: ['draft', 'published', 'ongoing', 'completed', 'cancelled'],
    default: 'draft'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt timestamp before saving
tournamentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Tournament = mongoose.model('Tournament', tournamentSchema);

export default Tournament; 