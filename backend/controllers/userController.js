const User = require('../models/User');
const { calculateBMR, calculateTDEE, calculateMacros } = require('../utils/fitnessCalculator');

// @desc    Complete user onboarding and calculate targets
// @route   POST /api/users/onboard
// @access  Private
const completeOnboarding = async (req, res) => {
  try {
    const {
      age, gender, height, weight, goalWeight, goalType,
      dietPreference, monthlyBudget, activityLevel,
      workoutLocation, experienceLevel, sleepHours
    } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Calculate metrics
    const bmr = calculateBMR(weight, height, age, gender);
    const tdee = calculateTDEE(bmr, activityLevel);
    const targets = calculateMacros(tdee, weight, goalType);

    // Update user profile
    user.age = age;
    user.gender = gender;
    user.height = height;
    user.weight = weight;
    user.goalWeight = goalWeight;
    user.goalType = goalType;
    user.dietPreference = dietPreference;
    user.monthlyBudget = monthlyBudget;
    user.activityLevel = activityLevel;
    user.workoutLocation = workoutLocation;
    user.experienceLevel = experienceLevel;
    user.sleepHours = sleepHours;
    user.targets = targets;
    user.isOnboardingComplete = true;

    const updatedUser = await user.save();

    res.status(200).json({
      message: 'Onboarding complete',
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  completeOnboarding,
  getUserProfile
};
