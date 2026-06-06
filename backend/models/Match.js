import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema({
  lostItemId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'LostItem'
  },
  foundItemId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'FoundItem'
  },
  confidenceScore: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

const Match = mongoose.model('Match', matchSchema);
export default Match;
