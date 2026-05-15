const express = require('express');
const { getReports } = require('../controllers/reportController');
const verifyFirebaseToken = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

router.get('/', verifyFirebaseToken, adminMiddleware, getReports);

module.exports = router;