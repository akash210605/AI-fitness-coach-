import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Flame, Droplets, Target, TrendingUp, Zap } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import useUserStore from '../store/useUserStore';
import useAuthStore from '../store/useAuthStore';

const Dashboard = () => {
  const { profile, getProfile, isLoading } = useUserStore();
  const { user } = useAuthStore();

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  if (isLoading || !profile) {
    return (
      <div className="flex justify-center items-center h-full">
        <span className="animate-spin w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full"></span>
      </div>
    );
  }

  const { targets } = profile;

  // Dummy progression logic based on goals
  const weightProgress = Math.abs(profile.weight - profile.goalWeight);
  const totalWeightToChange = 10; // Dummy baseline
  const progressPercent = Math.min(100, Math.max(0, 100 - (weightProgress / totalWeightToChange) * 100));

  const macroData = [
    { name: 'Protein', value: targets?.protein * 4 || 0, color: '#3B82F6' },
    { name: 'Carbs', value: targets?.carbs * 4 || 0, color: '#10B981' },
    { name: 'Fats', value: targets?.fats * 9 || 0, color: '#F59E0B' },
  ];

  const estimatedTimeline = profile.goalType === 'muscle_gain' ? '8-12 months' : '3-6 months';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 pb-20"
    >
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-text">Hello, {user?.name}</h2>
          <p className="text-muted">Here is your daily fitness overview.</p>
        </div>
        <div className="hidden md:flex items-center space-x-2 glass px-4 py-2 rounded-xl border border-orange-500/30">
          <Flame className="text-orange-500" size={20} />
          <span className="text-text font-bold">{profile.streak} Day Streak</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric Cards */}
        <div className="glass-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted font-medium">Daily Calories</h3>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <Zap className="text-primary" size={16} />
            </div>
          </div>
          <div className="text-3xl font-bold text-text">{targets?.calories} <span className="text-sm text-muted font-normal">kcal</span></div>
        </div>

        <div className="glass-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted font-medium">Protein Target</h3>
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
              <Target className="text-accent" size={16} />
            </div>
          </div>
          <div className="text-3xl font-bold text-text">{targets?.protein} <span className="text-sm text-muted font-normal">g</span></div>
        </div>

        <div className="glass-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted font-medium">Water Target</h3>
            <div className="w-8 h-8 rounded-full bg-blue-400/20 flex items-center justify-center">
              <Droplets className="text-blue-400" size={16} />
            </div>
          </div>
          <div className="text-3xl font-bold text-text">{targets?.waterLiters} <span className="text-sm text-muted font-normal">L</span></div>
        </div>

        <div className="glass-card border-primary/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-xl -mr-10 -mt-10"></div>
          <div className="relative z-10">
            <h3 className="text-primary font-bold mb-1 flex items-center gap-2"><TrendingUp size={16}/> Goal Tracker</h3>
            <p className="text-sm text-text mb-4">{profile.weight}kg ➔ {profile.goalWeight}kg</p>
            <div className="w-full bg-background rounded-full h-2 mb-2">
              <div className="bg-primary h-2 rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <p className="text-xs text-muted">Est. completion: {estimatedTimeline}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Macros Chart */}
        <div className="glass-card lg:col-span-1 flex flex-col items-center justify-center min-h-[300px]">
          <h3 className="text-lg font-bold text-text w-full text-left mb-4">Macro Split</h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E293B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#F8FAFC' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex space-x-4 text-sm mt-4">
            {macroData.map(item => (
              <div key={item.name} className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-muted">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="glass-card lg:col-span-2 relative overflow-hidden flex flex-col">
          <div className="absolute bottom-[-50px] right-[-50px] w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex items-center space-x-3 mb-6 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Activity className="text-accent" size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-text">AI Coach Insights</h3>
              <p className="text-sm text-muted">Weekly realistic analysis based on your data</p>
            </div>
          </div>

          <div className="space-y-4 relative z-10 flex-1">
            <div className="bg-background/50 border border-white/5 rounded-xl p-4 flex gap-4">
              <div className="text-primary mt-1"><Target size={20}/></div>
              <div>
                <h4 className="text-text font-medium text-sm">Pacing looks good</h4>
                <p className="text-muted text-sm mt-1">Based on your {profile.goalType.replace('_', ' ')} goal, your target of {targets?.calories} kcal is optimal. Make sure to hit your {targets?.protein}g protein consistently to avoid muscle loss.</p>
              </div>
            </div>
            
            <div className="bg-background/50 border border-white/5 rounded-xl p-4 flex gap-4">
              <div className="text-accent mt-1"><Droplets size={20}/></div>
              <div>
                <h4 className="text-text font-medium text-sm">Hydration Alert</h4>
                <p className="text-muted text-sm mt-1">Since you are taking creatine and working out {profile.activityLevel}, try to strictly maintain {targets?.waterLiters}L of water intake daily.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
