const mongoose = require('mongoose');

const progressLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true, default: Date.now },
  
  weight: { type: Number }, // Current weight for the day
  
  // Daily intakes
  caloriesConsumed: { type: Number, default: 0 },
  proteinConsumed: { type: Number, default: 0 },
  waterLiters: { type: Number, default: 0 },
  
  workoutCompleted: { type: Boolean, default: false },
  
  // Overall daily consistency score calculated by backend
  consistencyScore: { type: Number, default: 0 }
}, {
  timestamps: true
});

module.exports = mongoose.model('ProgressLog', progressLogSchema);
