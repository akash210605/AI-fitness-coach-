const express = require('express');
const router = express.Router();
const { chatWithAI, getHistory } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.post('/chat', protect, chatWithAI);
router.get('/history', protect, getHistory);

module.exports = router;
