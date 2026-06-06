import mongoose from 'mongoose';

const foundItemSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  title: {
    type: String,
    required: [true, 'Please add a title']
  },
  category: {
    type: String,
    required: [true, 'Please add a category']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  images: [{
    type: String, // Cloudinary URLs
  }],
  location: {
    type: String,
    required: [true, 'Please add a location where it was found']
  },
  dateFound: {
    type: Date,
    required: [true, 'Please add the date found']
  },
  status: {
    type: String,
    enum: ['active', 'returned', 'handed_over'],
    default: 'active'
  },
  rewardEnabled: {
    type: Boolean,
    default: false
  },
  rewardAmount: {
    type: Number,
    default: 0
  },
  qrCode: {
    type: String
  }
}, {
  timestamps: true
});

const FoundItem = mongoose.model('FoundItem', foundItemSchema);
export default FoundItem;
