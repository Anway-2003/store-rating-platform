const express = require('express');
const { body } = require('express-validator');
const { registerUser, loginUser, updatePassword, forgotPassword } = require('../controllers/authController');
const { verifyRole } = require('../middlewares/authMiddleware');

const router = express.Router();

// Route: POST /api/auth/register
router.post(
  '/register',
  [
    body('name').isLength({ min: 20, max: 60 }).withMessage('Name must be 20-60 characters.'),
    body('email').isEmail().withMessage('Provide a valid email address.'),
    body('password')
      .isLength({ min: 8, max: 16 }).withMessage('Password must be 8-16 characters.')
      .matches(/[A-Z]/).withMessage('Password must contain 1 uppercase letter.')
      .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('Password must contain 1 special character.'),
    body('address').optional().isLength({ max: 400 }).withMessage('Address max 400 characters.'),
  ],
  registerUser
);

// Route: POST /api/auth/login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Provide a valid email address.'),
    body('password').exists().withMessage('Password is required.'),
  ],
  loginUser
);

// Route: PUT /api/auth/update-password
router.put(
  '/update-password',
  [
    // Let ANY logged-in role update their password
    verifyRole(['NORMAL_USER', 'STORE_OWNER', 'SYSTEM_ADMIN']), 
    body('newPassword')
      .isLength({ min: 8, max: 16 }).withMessage('New password must be 8-16 characters.')
      .matches(/[A-Z]/).withMessage('New password must contain 1 uppercase letter.')
      .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('New password must contain 1 special character.'),
  ],
  updatePassword
);

// --- NEW ROUTE: POST /api/auth/forgot-password ---
router.post(
  '/forgot-password',
  [
    body('email').isEmail().withMessage('Provide a valid email address.'),
  ],
  forgotPassword
);

module.exports = router;