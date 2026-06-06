import Message from '../models/Message.js';
import Match from '../models/Match.js';
import Notification from '../models/Notification.js';

// @desc    Get messages for a specific match
// @route   GET /api/messages/:matchId
// @access  Private
const getMessages = async (req, res) => {
  try {
    const messages = await Message.find({ matchId: req.params.matchId })
      .populate('senderId', 'name avatar')
      .sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Send a new message
// @route   POST /api/messages
// @access  Private
const sendMessage = async (req, res) => {
  try {
    const { matchId, receiverId, content } = req.body;
    
    // Create the message
    const message = await Message.create({
      matchId,
      senderId: req.user._id,
      receiverId,
      content
    });
    
    // Create a notification for the receiver
    await Notification.create({
      userId: receiverId,
      title: 'New Message',
      message: `You have a new message from ${req.user.name}`,
      link: `/chat/${matchId}`
    });

    const populatedMessage = await message.populate('senderId', 'name avatar');
    res.status(201).json(populatedMessage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getMessages, sendMessage };
