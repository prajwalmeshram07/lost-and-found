import express from 'express';
import { getItemMatches, getUserMatches, rerunUserMatches } from '../controllers/matchController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/user').get(protect, getUserMatches);
router.route('/user/rerun').post(protect, rerunUserMatches);
router.route('/:itemId').get(protect, getItemMatches);

export default router;
