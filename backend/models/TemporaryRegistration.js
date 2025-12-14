import mongoose from 'mongoose';

const temporaryRegistrationSchema = new mongoose.Schema({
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
  formData: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 60 * 60 * 1000) // 1 hour expiry
  }
});

// Optional TTL index cleanup after expiry (requires MongoDB TTL support)
temporaryRegistrationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const TemporaryRegistration = mongoose.model('TemporaryRegistration', temporaryRegistrationSchema);

export default TemporaryRegistration;


