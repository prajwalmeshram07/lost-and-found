import UserReputation from '../models/UserReputation.js';

export const getReputation = async (req, res) => {
  try {
    let rep = await UserReputation.findOne({ user: req.params.userId });
    if (!rep) {
      rep = await UserReputation.create({ user: req.params.userId });
    }
    res.json(rep);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addPoints = async (req, res) => {
  try {
    const { points, reason } = req.body;
    let rep = await UserReputation.findOne({ user: req.params.userId });
    if (!rep) rep = await UserReputation.create({ user: req.params.userId });
    
    rep.points += points;
    if (reason === 'verified_report') rep.verifiedReports += 1;
    if (reason === 'successful_return') rep.successfulReturns += 1;
    if (reason === 'fraud') rep.points -= Math.abs(points); // Penalty
    
    await rep.save();
    res.json(rep);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
