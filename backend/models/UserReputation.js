import mongoose from 'mongoose';

const userReputationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  points: {
    type: Number,
    default: 0
  },
  successfulReturns: {
    type: Number,
    default: 0
  },
  verifiedReports: {
    type: Number,
    default: 0
  },
  trustLevel: {
    type: String,
    enum: ['Bronze', 'Silver', 'Gold', 'Platinum'],
    default: 'Bronze'
  }
}, {
  timestamps: true
});

userReputationSchema.pre('save', function(next) {
  if (this.points > 500) this.trustLevel = 'Platinum';
  else if (this.points > 200) this.trustLevel = 'Gold';
  else if (this.points > 50) this.trustLevel = 'Silver';
  else this.trustLevel = 'Bronze';
  next();
});

const UserReputation = mongoose.model('UserReputation', userReputationSchema);
export default UserReputation;
