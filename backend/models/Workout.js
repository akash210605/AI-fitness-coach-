const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sets: { type: Number, required: true },
  reps: { type: String, required: true }, // E.g., '8-12'
  weight: { type: Number }, // Logged weight in kg
  completed: { type: Boolean, default: false }
});

const workoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  splitType: { type: String }, // E.g., 'Push', 'Pull', 'Upper'
  date: { type: Date, default: Date.now },
  exercises: [exerciseSchema],
  duration: { type: Number }, // in minutes
  completed: { type: Boolean, default: false }
}, {
  timestamps: true
});

module.exports = mongoose.model('Workout', workoutSchema);
