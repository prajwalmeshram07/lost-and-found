import FraudAnalysis from '../models/FraudAnalysis.js';
import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';

export const evaluateFraud = async (req, res) => {
  try {
    const userId = req.params.userId;
    const lostCount = await LostItem.countDocuments({ user: userId });
    const foundCount = await FoundItem.countDocuments({ user: userId });
    
    let analysis = await FraudAnalysis.findOne({ user: userId });
    if (!analysis) {
      analysis = await FraudAnalysis.create({ user: userId });
    }

    // Very basic placeholder risk calculation
    let riskScore = 0;
    if (lostCount > 10) riskScore += 20; // Multiple claims might be suspicious
    if (foundCount > 20) riskScore += 10;
    
    analysis.riskScore = riskScore;
    analysis.duplicateReports = Math.floor(lostCount / 3);
    await analysis.save();

    res.json(analysis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
