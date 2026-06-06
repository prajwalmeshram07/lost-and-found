import express from 'express';
import multer from 'multer';
import path from 'path';
import { reportLostItem, reportFoundItem, getLostItems, getFoundItems } from '../controllers/itemController.js';
import { protect } from '../middleware/authMiddleware.js';

// Set up disk storage for local uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

const router = express.Router();

router.route('/lost')
  .post(protect, upload.array('images', 5), reportLostItem)
  .get(getLostItems);

router.route('/found')
  .post(protect, upload.array('images', 5), reportFoundItem)
  .get(getFoundItems);

export default router;
