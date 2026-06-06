import mongoose from 'mongoose';

const fraudAnalysisSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  riskScore: {
    type: Number,
    default: 0
  },
  duplicateReports: {
    type: Number,
    default: 0
  },
  suspiciousClaims: {
    type: Number,
    default: 0
  },
  riskLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Low'
  }
}, {
  timestamps: true
});

fraudAnalysisSchema.pre('save', function(next) {
  if (this.riskScore > 70) this.riskLevel = 'High';
  else if (this.riskScore > 30) this.riskLevel = 'Medium';
  else this.riskLevel = 'Low';
  next();
});

const FraudAnalysis = mongoose.model('FraudAnalysis', fraudAnalysisSchema);
export default FraudAnalysis;
