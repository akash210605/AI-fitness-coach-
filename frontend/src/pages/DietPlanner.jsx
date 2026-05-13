import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, IndianRupee, Target } from 'lucide-react';

const DietPlanner = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
          <Utensils className="text-accent" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-text">Budget Diet Planner</h2>
          <p className="text-muted">High-protein, affordable Indian meal plans.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card md:col-span-1 border-accent/20">
          <h3 className="text-lg font-bold text-text mb-4">Your Budget</h3>
          <div className="flex items-center justify-between mb-4 bg-background/50 p-4 rounded-xl">
            <span className="text-muted">Monthly Limit</span>
            <span className="text-accent font-bold flex items-center"><IndianRupee size={16}/> 3000</span>
          </div>
          <div className="flex items-center justify-between bg-background/50 p-4 rounded-xl">
            <span className="text-muted">Target Calories</span>
            <span className="text-white font-bold flex items-center"><Target size={16} className="mr-1 text-primary"/> 2500</span>
          </div>
          
          <button className="w-full mt-6 bg-accent hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            Generate New Plan
          </button>
        </div>

        <div className="glass-card md:col-span-2 relative">
          <h3 className="text-lg font-bold text-text mb-4">Current Meal Plan</h3>
          
          <div className="space-y-4">
            <div className="bg-background/50 border border-white/5 p-4 rounded-xl">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-primary font-bold">Breakfast</h4>
                <span className="text-xs text-muted">450 kcal | 25g protein</span>
              </div>
              <ul className="list-disc list-inside text-sm text-text space-y-1">
                <li>3 Boiled Eggs (Rs. 21)</li>
                <li>1 bowl Oats with Milk (Rs. 15)</li>
                <li>1 Banana (Rs. 5)</li>
              </ul>
            </div>

            <div className="bg-background/50 border border-white/5 p-4 rounded-xl">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-accent font-bold">Lunch</h4>
                <span className="text-xs text-muted">700 kcal | 35g protein</span>
              </div>
              <ul className="list-disc list-inside text-sm text-text space-y-1">
                <li>100g Soya Chunks dry (Rs. 10)</li>
                <li>1 bowl Dal Tadka (Rs. 12)</li>
                <li>2 Roti & 1 bowl Rice (Rs. 10)</li>
              </ul>
            </div>

            <div className="bg-background/50 border border-white/5 p-4 rounded-xl">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-orange-400 font-bold">Dinner</h4>
                <span className="text-xs text-muted">600 kcal | 40g protein</span>
              </div>
              <ul className="list-disc list-inside text-sm text-text space-y-1">
                <li>100g Paneer Bhurji (Rs. 35)</li>
                <li>2 Roti (Rs. 6)</li>
                <li>Green Salad (Rs. 5)</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-sm">
            <span className="text-muted">Estimated Daily Cost: <strong className="text-accent">~Rs. 119</strong></span>
            <span className="text-muted">Monthly Cost: <strong className="text-accent">~Rs. 3570</strong></span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DietPlanner;
