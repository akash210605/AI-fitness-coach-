const mongoose = require('mongoose');

const mealItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: String, required: true },
  protein: { type: Number },
  calories: { type: Number },
  cost: { type: Number } // Estimated cost in INR
});

const mealSchema = new mongoose.Schema({
  type: { type: String }, // Breakfast, Lunch, Snack, Dinner
  items: [mealItemSchema],
  totalProtein: { type: Number },
  totalCalories: { type: Number }
});

const dietPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  meals: [mealSchema],
  dailyTargetCalories: { type: Number },
  dailyTargetProtein: { type: Number },
  estimatedMonthlyCost: { type: Number },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

module.exports = mongoose.model('DietPlan', dietPlanSchema);
