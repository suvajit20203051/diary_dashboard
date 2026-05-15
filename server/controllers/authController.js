const User = require('../models/User');
const admin = require('../config/firebaseAdmin');

const login = async (req, res) => {
  if (!admin) {
    return res.status(500).json({ message: 'Firebase Admin not configured' });
  }
  try {
    const token = req.body.token || req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(400).json({ message: 'Firebase ID token is required' });
    }

    const decoded = await admin.auth().verifyIdToken(token);
    let user = await User.findOne({ firebaseUID: decoded.uid });
    if (!user) {
      user = new User({
        name: decoded.name || 'Customer',
        email: decoded.email,
        firebaseUID: decoded.uid,
        role: 'customer',
      });
      await user.save();
    }
    res.json({ user });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findOne({ firebaseUID: req.user.uid });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const updates = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
    };
    const user = await User.findOneAndUpdate(
      { firebaseUID: req.user.uid },
      updates,
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { login, getProfile, updateProfile };