const DietPlan = require('../models/DietPlan');

// @desc    Get active diet plan
// @route   GET /api/diet
// @access  Private
const getDietPlan = async (req, res) => {
  try {
    const dietPlan = await DietPlan.findOne({ user: req.user.id, isActive: true });
    
    if (!dietPlan) {
      return res.status(404).json({ message: 'No active diet plan found' });
    }

    res.status(200).json(dietPlan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new diet plan (this will eventually integrate with AI)
// @route   POST /api/diet
// @access  Private
const createDietPlan = async (req, res) => {
  try {
    const { meals, dailyTargetCalories, dailyTargetProtein, estimatedMonthlyCost } = req.body;

    // Deactivate previous plans
    await DietPlan.updateMany({ user: req.user.id }, { isActive: false });

    const newDietPlan = await DietPlan.create({
      user: req.user.id,
      meals,
      dailyTargetCalories,
      dailyTargetProtein,
      estimatedMonthlyCost,
      isActive: true
    });

    res.status(201).json(newDietPlan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDietPlan,
  createDietPlan
};
