// Utility functions for fitness calculations

// Calculate BMI
const calculateBMI = (weight, height) => {
  const heightInMeters = height / 100;
  return (weight / (heightInMeters * heightInMeters)).toFixed(2);
};

// Calculate BMR (Mifflin-St Jeor Equation)
const calculateBMR = (weight, height, age, gender) => {
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }
  return bmr;
};

// Calculate TDEE based on activity level
const calculateTDEE = (bmr, activityLevel) => {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };
  return bmr * (multipliers[activityLevel] || 1.2);
};

// Calculate Macro Targets
const calculateMacros = (tdee, weight, goalType) => {
  let targetCalories = tdee;
  
  if (goalType === 'muscle_gain') {
    targetCalories += 300; // 300 surplus
  } else if (goalType === 'fat_loss') {
    targetCalories -= 500; // 500 deficit
  }

  // Protein: ~2g per kg of body weight for muscle gain/fat loss
  const protein = Math.round(weight * 2.2); 
  const proteinCalories = protein * 4;

  // Fats: ~25% of total calories
  const fatsCalories = targetCalories * 0.25;
  const fats = Math.round(fatsCalories / 9);

  // Carbs: Remaining calories
  const carbsCalories = targetCalories - proteinCalories - fatsCalories;
  const carbs = Math.round(carbsCalories / 4);

  return {
    calories: Math.round(targetCalories),
    protein,
    carbs,
    fats,
    waterLiters: weight > 70 ? 3.5 : 2.5
  };
};

module.exports = {
  calculateBMI,
  calculateBMR,
  calculateTDEE,
  calculateMacros
};
