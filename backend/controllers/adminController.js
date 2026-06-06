import User from '../models/User.js';
import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';
import Match from '../models/Match.js';

// @desc    Get dashboard metrics
// @route   GET /api/admin/metrics
// @access  Private/Admin
const getMetrics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({});
    const lostReports = await LostItem.countDocuments({});
    const foundReports = await FoundItem.countDocuments({});
    const successfulRecoveries = await Match.countDocuments({ status: 'verified' });
    
    const totalMatches = await Match.countDocuments({});
    const matchAccuracy = totalMatches > 0 ? ((successfulRecoveries / totalMatches) * 100).toFixed(1) : 0;

    res.json({
      totalUsers,
      lostReports,
      foundReports,
      successfulRecoveries,
      matchAccuracy
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getMetrics };
