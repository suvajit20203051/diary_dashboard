const express = require('express');
const { login, getProfile, updateProfile } = require('../controllers/authController');
const verifyFirebaseToken = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/login', login);
router.get('/profile', verifyFirebaseToken, getProfile);
router.put('/profile', verifyFirebaseToken, updateProfile);

module.exports = router;