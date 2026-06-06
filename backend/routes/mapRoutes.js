import express from 'express';
import { getHeatmapData } from '../controllers/mapController.js';

const router = express.Router();

router.get('/heatmap', getHeatmapData);

export default router;
