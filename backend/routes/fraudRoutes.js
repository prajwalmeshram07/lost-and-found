import express from 'express';
import { evaluateFraud } from '../controllers/fraudController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/evaluate/:userId', protect, admin, evaluateFraud);

export default router;
