import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';
import axios from 'axios';
import QRCode from 'qrcode';
import Match from '../models/Match.js';

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

const processWithAI = async (item, type) => {
  try {
    // Generate Embedding
    await axios.post(`${AI_SERVICE_URL}/ai/generate-embedding`, {
      item_id: item._id.toString(),
      item_type: type,
      description: `${item.title} - ${item.description}`,
      image_url: item.images.length > 0 ? item.images[0] : null,
      metadata: { category: item.category, location: item.location }
    });
    
    // Find Matches
    const matchRes = await axios.post(`${AI_SERVICE_URL}/ai/find-matches`, {
      item_id: item._id.toString(),
      item_type: type
    });
    
    const matches = matchRes.data.matches || [];
    for (const match of matches) {
      if (match.confidenceScore > 0.75) { // Increased threshold for tighter matches
        await Match.create({
          lostItemId: type === 'lost' ? item._id : match.item_id,
          foundItemId: type === 'found' ? item._id : match.item_id,
          confidenceScore: match.confidenceScore
        });
      }
    }
  } catch (error) {
    console.error('AI processing failed:', error.message);
  }
};

// Cloudinary logic removed for local storage

// @desc    Report a lost item
// @route   POST /api/items/lost
// @access  Private
const reportLostItem = async (req, res) => {
  try {
    const { title, category, description, location, dateLost } = req.body;
    let imageUrls = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        // Save the local URL path for the frontend
        imageUrls.push(`http://localhost:5000/uploads/${file.filename}`);
      }
    }

    const lostItem = await LostItem.create({
      user: req.user._id,
      title,
      category,
      description,
      location,
      dateLost,
      images: imageUrls
    });

    // Generate QR Code
    const qrData = JSON.stringify({ type: 'lost', id: lostItem._id });
    const qrCode = await QRCode.toDataURL(qrData);
    lostItem.qrCode = qrCode;
    await lostItem.save();

    // Fire and forget AI processing
    processWithAI(lostItem, 'lost');

    res.status(201).json(lostItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Report a found item
// @route   POST /api/items/found
// @access  Private
const reportFoundItem = async (req, res) => {
  try {
    const { title, category, description, location, dateFound } = req.body;
    let imageUrls = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        // Save the local URL path for the frontend
        imageUrls.push(`http://localhost:5000/uploads/${file.filename}`);
      }
    }

    const foundItem = await FoundItem.create({
      user: req.user._id,
      title,
      category,
      description,
      location,
      dateFound,
      images: imageUrls
    });

    // Generate QR Code
    const qrData = JSON.stringify({ type: 'found', id: foundItem._id });
    const qrCode = await QRCode.toDataURL(qrData);
    foundItem.qrCode = qrCode;
    await foundItem.save();

    // Fire and forget AI processing
    processWithAI(foundItem, 'found');

    res.status(201).json(foundItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all lost items
// @route   GET /api/items/lost
// @access  Public
const getLostItems = async (req, res) => {
  try {
    const items = await LostItem.find({}).populate('user', 'name avatar').sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all found items
// @route   GET /api/items/found
// @access  Public
const getFoundItems = async (req, res) => {
  try {
    const items = await FoundItem.find({}).populate('user', 'name avatar').sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { reportLostItem, reportFoundItem, getLostItems, getFoundItems };
