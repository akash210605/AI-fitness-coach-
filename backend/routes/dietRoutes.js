const express = require('express');
const router = express.Router();
const { getDietPlan, createDietPlan } = require('../controllers/dietController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(protect, getDietPlan)
  .post(protect, createDietPlan);

module.exports = router;
