const express = require('express');
const { getDashboardStats, getAllUsers, addUser, addStore } = require('../controllers/adminController');
const { verifyRole } = require('../middlewares/authMiddleware');

const router = express.Router();

// Protect all admin routes with middleware
router.use(verifyRole(['SYSTEM_ADMIN']));

router.get('/dashboard', getDashboardStats);
router.get('/users', getAllUsers);
router.post('/users', addUser); // <-- NEW ROUTE
router.post('/stores', addStore);

module.exports = router;