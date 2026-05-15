const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: String,
  phone: String,
  address: String,
  email: String,
  firebaseUID: String,
  role: {
    type: String,
    enum: ["admin", "customer"],
    default: "customer",
  },
  accountStatus: {
    type: String,
    enum: ["active", "inactive", "suspended"],
    default: "active",
  },
  membership: {
    type: String,
    enum: ["basic", "premium", "enterprise"],
    default: "basic",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model('User', UserSchema);