import Match from '../models/Match.js';
import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';

// @desc    Get matches for a specific item
// @route   GET /api/matches/:itemId
// @access  Private
const getItemMatches = async (req, res) => {
  try {
    const { itemId } = req.params;
    
    // Find where the item is either the lost item or the found item
    const matches = await Match.find({
      $or: [{ lostItemId: itemId }, { foundItemId: itemId }]
    })
    .populate('lostItemId')
    .populate('foundItemId')
    .sort({ confidenceScore: -1 });

    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all matches for a user
// @route   GET /api/matches/user
// @access  Private
const getUserMatches = async (req, res) => {
  try {
    const userId = req.user._id;

    const lostItems = await LostItem.find({ user: userId }).select('_id');
    const lostItemIds = lostItems.map(item => item._id);

    // Only fetch matches where the user reported the LOST item. Finders shouldn't see matches.
    const matches = await Match.find({
      lostItemId: { $in: lostItemIds }
    })
    .populate('lostItemId')
    .populate('foundItemId')
    .sort({ confidenceScore: -1 });

    // Limit to top 2 matches per lost item to prevent dashboard clutter
    const groupedMatches = {};
    for (const match of matches) {
      const id = match.lostItemId?._id?.toString();
      if (!id) continue;
      if (!groupedMatches[id]) {
        groupedMatches[id] = [];
      }
      
      // Prevent showing identical found items if user uploaded duplicates
      const foundId = match.foundItemId?._id?.toString();
      const isDuplicateFound = groupedMatches[id].some(m => m.foundItemId?._id?.toString() === foundId);
      
      if (!isDuplicateFound && groupedMatches[id].length < 2) {
        groupedMatches[id].push(match);
      }
    }

    const uniqueMatches = Object.values(groupedMatches).flat();
    res.json(uniqueMatches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

import axios from 'axios';
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

// @desc    Re-run AI matching for all user lost items
// @route   POST /api/matches/user/rerun
// @access  Private
const rerunUserMatches = async (req, res) => {
  try {
    const userId = req.user._id;

    // Seed the AI Server's in-memory FAISS index with ALL database items
    const allLost = await LostItem.find({});
    const allFound = await FoundItem.find({});

    const generateAll = [...allLost.map(i => ({...i._doc, type: 'lost'})), ...allFound.map(i => ({...i._doc, type: 'found'}))];
    for (const item of generateAll) {
      try {
        await axios.post(`${AI_SERVICE_URL}/ai/generate-embedding`, {
          item_id: item._id.toString(),
          item_type: item.type,
          description: `${item.title} - ${item.description || ''}`,
          image_url: item.images && item.images.length > 0 ? item.images[0] : null,
          metadata: { category: item.category, location: item.location }
        });
      } catch (err) {
        console.error('AI seeding failed for item:', item._id, err.message);
      }
    }

    const lostItems = await LostItem.find({ user: userId });
    let newMatchesFound = 0;

    for (const item of lostItems) {
      try {
        const matchRes = await axios.post(`${AI_SERVICE_URL}/ai/find-matches`, {
          item_id: item._id.toString(),
          item_type: 'lost'
        });
        
        const matches = matchRes.data.matches || [];
        for (const match of matches) {
          if (match.confidenceScore > 0.75) {
            const existing = await Match.findOne({ lostItemId: item._id, foundItemId: match.item_id });
            if (!existing) {
              await Match.create({
                lostItemId: item._id,
                foundItemId: match.item_id,
                confidenceScore: match.confidenceScore
              });
              newMatchesFound++;
            } else {
              existing.confidenceScore = match.confidenceScore;
              await existing.save();
            }
          }
        }
      } catch (err) {
        console.error('AI processing failed for item:', item._id, err.message);
      }
    }

    res.json({ message: 'AI Analysis complete', newMatchesFound });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getItemMatches, getUserMatches, rerunUserMatches };
