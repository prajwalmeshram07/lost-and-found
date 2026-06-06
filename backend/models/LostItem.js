import mongoose from 'mongoose';

const lostItemSchema = new mongoose.Schema({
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
    required: [true, 'Please add a location']
  },
  dateLost: {
    type: Date,
    required: [true, 'Please add the date lost']
  },
  status: {
    type: String,
    enum: ['active', 'recovered', 'closed'],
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

const LostItem = mongoose.model('LostItem', lostItemSchema);
export default LostItem;
