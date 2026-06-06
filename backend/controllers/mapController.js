import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';

export const getHeatmapData = async (req, res) => {
  try {
    const lostItems = await LostItem.find({}).select('location');
    const foundItems = await FoundItem.find({}).select('location');
    
    // In a real application, you'd geo-code 'location' strings to lat/lng.
    // For this prototype, we'll return mock coordinates grouped around a center (e.g. Pune/Mumbai)
    // assuming 'location' doesn't contain strict coords.
    const mockHeatmap = [];
    const centerLat = 18.5204;
    const centerLng = 73.8567;
    
    [...lostItems, ...foundItems].forEach(item => {
      mockHeatmap.push({
        lat: centerLat + (Math.random() - 0.5) * 0.1,
        lng: centerLng + (Math.random() - 0.5) * 0.1,
        intensity: Math.random()
      });
    });

    res.json(mockHeatmap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
