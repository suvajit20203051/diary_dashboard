const express = require('express');
const { getCustomers, addCustomer, updateCustomer, deleteCustomer } = require('../controllers/customerController');
const verifyFirebaseToken = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

router.get('/', verifyFirebaseToken, adminMiddleware, getCustomers);
router.post('/', verifyFirebaseToken, adminMiddleware, addCustomer);
router.put('/:id', verifyFirebaseToken, adminMiddleware, updateCustomer);
router.delete('/:id', verifyFirebaseToken, adminMiddleware, deleteCustomer);

module.exports = router;