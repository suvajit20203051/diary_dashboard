const admin = require('../config/firebaseAdmin');

const verifyFirebaseToken = async (req, res, next) => {
  if (!admin) {
    return res.status(500).json({ message: 'Firebase Admin not configured' });
  }
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

module.exports = verifyFirebaseToken;