const express = require('express');
const { getAllStores, rateStore, getOwnerDashboard } = require('../controllers/storeController');
const { verifyRole } = require('../middlewares/authMiddleware');

const router = express.Router();

// Normal User Routes
router.get('/', verifyRole(['NORMAL_USER', 'SYSTEM_ADMIN']), getAllStores);
router.post('/:storeId/rate', verifyRole(['NORMAL_USER']), rateStore);

// Store Owner Routes
router.get('/owner/dashboard', verifyRole(['STORE_OWNER']), getOwnerDashboard);

module.exports = router;