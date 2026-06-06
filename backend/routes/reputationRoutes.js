import express from 'express';
import { getReputation, addPoints } from '../controllers/reputationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:userId', protect, getReputation);
router.post('/:userId/points', protect, addPoints);

export default router;
