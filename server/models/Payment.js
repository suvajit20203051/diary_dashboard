const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  amount: Number,
  status: {
    type: String,
    enum: ["paid", "pending"],
  },
  date: Date,
});

module.exports = mongoose.model('Payment', PaymentSchema);