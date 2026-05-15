const mongoose = require('mongoose');

const DailyEntrySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  milkQty: {
    type: Number,
    default: 0,
  },
  curdQty: {
    type: Number,
    default: 0,
  },
  paneerQty: {
    type: Number,
    default: 0,
  },
  totalAmount: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },
  adminComment: {
    type: String,
    default: '',
  },
  notification: {
    type: String,
    default: '',
  },
});

module.exports = mongoose.model('DailyEntry', DailyEntrySchema);