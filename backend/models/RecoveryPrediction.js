import mongoose from 'mongoose';

const recoveryPredictionSchema = new mongoose.Schema({
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'LostItem'
  },
  category: String,
  location: String,
  timeSinceLost: Number, // in days
  recoveryProbability: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

const RecoveryPrediction = mongoose.model('RecoveryPrediction', recoveryPredictionSchema);
export default RecoveryPrediction;
