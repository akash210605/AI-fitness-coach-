import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Target, Activity, CheckCircle, IndianRupee } from 'lucide-react';
import useUserStore from '../store/useUserStore';

const Onboarding = () => {
  const navigate = useNavigate();
  const { completeOnboarding, isLoading, isError, message } = useUserStore();

  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState({
    age: 25,
    gender: 'male',
    height: 175,
    weight: 70,
    goalWeight: 75,
    goalType: 'muscle_gain',
    dietPreference: 'non-vegetarian',
    monthlyBudget: 3000,
    activityLevel: 'moderate',
    workoutLocation: 'gym',
    experienceLevel: 'beginner',
    sleepHours: 7,
  });

  const handleNext = () => setStep((prev) => Math.min(prev + 1, totalSteps));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    const success = await completeOnboarding(formData);
    if (success) {
      navigate('/dashboard');
    }
  };

  const renderStepIndicators = () => (
    <div className="flex justify-center space-x-2 mb-8">
      {[...Array(totalSteps)].map((_, i) => (
        <div 
          key={i} 
          className={`h-2 rounded-full transition-all duration-300 ${i + 1 === step ? 'w-8 bg-primary' : i + 1 < step ? 'w-8 bg-primary/50' : 'w-2 bg-white/20'}`}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-2xl relative z-10">
        <div className="text-center mb-8">
          <Activity className="text-primary mx-auto mb-4" size={36} />
          <h1 className="text-3xl md:text-4xl font-bold text-text mb-2">Let's customize your journey</h1>
          <p className="text-muted">Our AI needs some details to create your perfect plan</p>
        </div>

        {renderStepIndicators()}

        <div className="glass-card overflow-hidden relative min-h-[400px] flex flex-col">
          {isError && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-6 text-sm text-center">
              {message}
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="flex-1 space-y-6">
                <h2 className="text-2xl font-bold text-text flex items-center gap-2"><Target className="text-primary"/> Personal Basics</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Age</label>
                    <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full bg-background border border-white/10 rounded-xl p-3 text-text focus:border-primary outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Gender</label>
                    <select name="gender" value={formData.gender} onChange={handleChange} className="w-full bg-background border border-white/10 rounded-xl p-3 text-text focus:border-primary outline-none">
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Height (cm)</label>
                    <input type="number" name="height" value={formData.height} onChange={handleChange} className="w-full bg-background border border-white/10 rounded-xl p-3 text-text focus:border-primary outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Current Weight (kg)</label>
                    <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full bg-background border border-white/10 rounded-xl p-3 text-text focus:border-primary outline-none" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="flex-1 space-y-6">
                <h2 className="text-2xl font-bold text-text">Your Goals</h2>
                
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Goal Type</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'muscle_gain', label: 'Build Muscle' },
                        { id: 'fat_loss', label: 'Lose Fat' },
                        { id: 'maintenance', label: 'Maintain' }
                      ].map(type => (
                        <div 
                          key={type.id}
                          onClick={() => setFormData({...formData, goalType: type.id})}
                          className={`p-4 rounded-xl border cursor-pointer text-center transition-all ${formData.goalType === type.id ? 'border-primary bg-primary/20 text-primary' : 'border-white/10 bg-background text-muted hover:border-white/30'}`}
                        >
                          {type.label}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Target Weight (kg)</label>
                    <input type="number" name="goalWeight" value={formData.goalWeight} onChange={handleChange} className="w-full bg-background border border-white/10 rounded-xl p-3 text-text focus:border-primary outline-none" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="flex-1 space-y-6">
                <h2 className="text-2xl font-bold text-text">Diet & Budget</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-muted mb-2">Diet Preference</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'vegetarian', label: 'Vegetarian' },
                        { id: 'non-vegetarian', label: 'Non-Vegetarian' }
                      ].map(pref => (
                        <div 
                          key={pref.id}
                          onClick={() => setFormData({...formData, dietPreference: pref.id})}
                          className={`p-4 rounded-xl border cursor-pointer text-center transition-all ${formData.dietPreference === pref.id ? 'border-accent bg-accent/20 text-accent' : 'border-white/10 bg-background text-muted hover:border-white/30'}`}
                        >
                          {pref.label}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-muted mb-2 flex items-center gap-2"><IndianRupee size={16}/> Monthly Food Budget (INR)</label>
                    <input type="number" name="monthlyBudget" value={formData.monthlyBudget} onChange={handleChange} className="w-full bg-background border border-white/10 rounded-xl p-3 text-text focus:border-accent outline-none" />
                    <p className="text-xs text-muted mt-2">We'll use this to find the most affordable high-protein Indian foods for you.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="flex-1 space-y-6">
                <h2 className="text-2xl font-bold text-text">Lifestyle</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Activity Level</label>
                    <select name="activityLevel" value={formData.activityLevel} onChange={handleChange} className="w-full bg-background border border-white/10 rounded-xl p-3 text-text focus:border-primary outline-none">
                      <option value="sedentary">Sedentary (Office Job)</option>
                      <option value="light">Light (1-3 days/week)</option>
                      <option value="moderate">Moderate (3-5 days/week)</option>
                      <option value="active">Active (6-7 days/week)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Experience</label>
                    <select name="experienceLevel" value={formData.experienceLevel} onChange={handleChange} className="w-full bg-background border border-white/10 rounded-xl p-3 text-text focus:border-primary outline-none">
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Workout Location</label>
                    <select name="workoutLocation" value={formData.workoutLocation} onChange={handleChange} className="w-full bg-background border border-white/10 rounded-xl p-3 text-text focus:border-primary outline-none">
                      <option value="gym">Gym</option>
                      <option value="home">Home (Bodyweight/Dumbbells)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Sleep (Hours/night)</label>
                    <input type="number" name="sleepHours" value={formData.sleepHours} onChange={handleChange} className="w-full bg-background border border-white/10 rounded-xl p-3 text-text focus:border-primary outline-none" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
            {step > 1 ? (
              <button onClick={handlePrev} className="px-6 py-2 rounded-xl text-muted hover:text-text hover:bg-white/5 flex items-center transition-colors">
                <ArrowLeft size={18} className="mr-2" /> Back
              </button>
            ) : <div></div>}
            
            {step < totalSteps ? (
              <button onClick={handleNext} className="px-6 py-2 rounded-xl bg-primary hover:bg-blue-600 text-white font-medium flex items-center transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                Continue <ArrowRight size={18} className="ml-2" />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={isLoading} className="px-6 py-2 rounded-xl bg-accent hover:bg-emerald-600 text-white font-medium flex items-center transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                {isLoading ? <span className="animate-spin w-4 h-4 border-2 border-white/20 border-t-white rounded-full mr-2"></span> : <CheckCircle size={18} className="mr-2" />}
                Complete Setup
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
