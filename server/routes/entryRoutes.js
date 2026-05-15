const express = require('express');
const {
  getEntries,
  getUserEntries,
  addEntry,
  updateEntry,
  deleteEntry,
} = require('../controllers/entryController');
const verifyFirebaseToken = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

router.get('/', verifyFirebaseToken, adminMiddleware, getEntries);
router.get('/user', verifyFirebaseToken, getUserEntries);
router.post('/', verifyFirebaseToken, addEntry);
router.put('/:id', verifyFirebaseToken, adminMiddleware, updateEntry);
router.delete('/:id', verifyFirebaseToken, adminMiddleware, deleteEntry);

module.exports = router;