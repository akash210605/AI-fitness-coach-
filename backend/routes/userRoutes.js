const express = require('express');
const router = express.Router();
const { completeOnboarding, getUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.post('/onboard', protect, completeOnboarding);
router.get('/profile', protect, getUserProfile);

module.exports = router;
