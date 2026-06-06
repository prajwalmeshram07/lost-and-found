import mongoose from 'mongoose';

const itemFingerprintSchema = new mongoose.Schema({
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'itemModel'
  },
  itemModel: {
    type: String,
    required: true,
    enum: ['LostItem', 'FoundItem']
  },
  shape: String,
  color: String,
  logo: String,
  stickers: [String],
  visibleDamage: [String],
  distinctiveMarks: [String]
}, {
  timestamps: true
});

const ItemFingerprint = mongoose.model('ItemFingerprint', itemFingerprintSchema);
export default ItemFingerprint;
