const express = require('express');
const router = express.Router();
const { registerUser } = require('../controllers/authController');

// Create Account API ఎండ్‌పాయింట్
router.post('/register', registerUser);

module.exports = router;