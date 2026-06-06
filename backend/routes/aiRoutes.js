import express from 'express';
import { analyzeItem, explainMatch, getFingerprint, translateText } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/analyze-item', protect, analyzeItem);
router.post('/explain-match', protect, explainMatch);
router.post('/fingerprint', protect, getFingerprint);
router.post('/translate', protect, translateText);

export default router;
