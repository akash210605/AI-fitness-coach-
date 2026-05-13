const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  
  // Onboarding Data
  age: { type: Number },
  gender: { type: String, enum: ['male', 'female', 'other'] },
  height: { type: Number }, // in cm
  weight: { type: Number }, // in kg
  goalWeight: { type: Number }, // in kg
  goalType: { type: String, enum: ['muscle_gain', 'fat_loss', 'maintenance'] },
  dietPreference: { type: String, enum: ['vegetarian', 'non-vegetarian'] },
  monthlyBudget: { type: Number }, // in INR
  activityLevel: { type: String, enum: ['sedentary', 'light', 'moderate', 'active', 'very_active'] },
  workoutLocation: { type: String, enum: ['gym', 'home'] },
  experienceLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'] },
  sleepHours: { type: Number },
  
  // Calculated fitness targets (TDEE, BMR, etc.)
  targets: {
    calories: { type: Number },
    protein: { type: Number },
    carbs: { type: Number },
    fats: { type: Number },
    waterLiters: { type: Number, default: 3 }
  },

  // Gamification & Progress
  streak: { type: Number, default: 0 },
  xp: { type: Number, default: 0 },
  lastLogin: { type: Date },
  
  isOnboardingComplete: { type: Boolean, default: false }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
