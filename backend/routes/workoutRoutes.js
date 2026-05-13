const express = require('express');
const router = express.Router();
const { getWorkouts, createWorkout, updateWorkout } = require('../controllers/workoutController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(protect, getWorkouts)
  .post(protect, createWorkout);

router.route('/:id')
  .put(protect, updateWorkout);

module.exports = router;
