import express from 'express';
import { getMetrics } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/metrics').get(protect, admin, getMetrics);

export default router;
