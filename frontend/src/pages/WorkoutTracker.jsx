import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Plus, CheckCircle, Clock } from 'lucide-react';

const WorkoutTracker = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
            <Dumbbell className="text-orange-500" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-text">Workout Tracker</h2>
            <p className="text-muted">Log your sets, reps, and progression.</p>
          </div>
        </div>
        <button className="hidden md:flex items-center bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-xl transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]">
          <Plus size={18} className="mr-1" /> New Workout
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card lg:col-span-2 border-primary/20">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-text flex items-center gap-2">
              Today's Plan: <span className="text-primary font-normal">Push Day (Chest, Shoulders, Triceps)</span>
            </h3>
            <span className="text-muted text-sm flex items-center"><Clock size={14} className="mr-1"/> 60 mins</span>
          </div>

          <div className="space-y-4">
            <div className="bg-background/50 border border-white/5 p-4 rounded-xl relative overflow-hidden group hover:border-white/10 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-text font-bold">Barbell Bench Press</h4>
                  <p className="text-sm text-muted">3 sets x 8-10 reps</p>
                </div>
                <div className="text-accent flex items-center gap-1 text-sm bg-accent/10 px-2 py-1 rounded-md">
                  <CheckCircle size={14} /> Completed
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="bg-background p-2 rounded-lg text-center border border-white/5">
                  <span className="text-muted block text-xs mb-1">Set 1</span>
                  <span className="text-white">60 kg x 10</span>
                </div>
                <div className="bg-background p-2 rounded-lg text-center border border-white/5">
                  <span className="text-muted block text-xs mb-1">Set 2</span>
                  <span className="text-white">65 kg x 8</span>
                </div>
                <div className="bg-background p-2 rounded-lg text-center border border-white/5">
                  <span className="text-muted block text-xs mb-1">Set 3</span>
                  <span className="text-white">65 kg x 8</span>
                </div>
              </div>
            </div>

            <div className="bg-background/50 border border-white/5 p-4 rounded-xl relative overflow-hidden group hover:border-white/10 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-text font-bold">Incline Dumbbell Press</h4>
                  <p className="text-sm text-muted">3 sets x 10-12 reps</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="bg-background p-2 rounded-lg flex items-center justify-center border border-white/5 hover:border-primary/50 cursor-pointer transition-colors text-muted">
                  Log Set 1
                </div>
                <div className="bg-background p-2 rounded-lg flex items-center justify-center border border-white/5 hover:border-primary/50 cursor-pointer transition-colors text-muted">
                  Log Set 2
                </div>
                <div className="bg-background p-2 rounded-lg flex items-center justify-center border border-white/5 hover:border-primary/50 cursor-pointer transition-colors text-muted">
                  Log Set 3
                </div>
              </div>
            </div>
            
            <button className="w-full mt-4 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 font-bold py-3 rounded-xl transition-all flex justify-center items-center">
              Finish Workout
            </button>
          </div>
        </div>

        <div className="glass-card lg:col-span-1">
          <h3 className="text-lg font-bold text-text mb-4">Past Workouts</h3>
          <div className="space-y-3">
            {[
              { day: 'Yesterday', title: 'Pull Day', duration: '55m', color: 'text-blue-400' },
              { day: 'Monday', title: 'Leg Day', duration: '65m', color: 'text-red-400' },
              { day: 'Sunday', title: 'Rest', duration: '-', color: 'text-muted' },
              { day: 'Saturday', title: 'Push Day', duration: '58m', color: 'text-orange-400' },
            ].map((workout, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-background/30 border border-white/5">
                <div>
                  <h4 className={`font-medium ${workout.title === 'Rest' ? 'text-muted' : 'text-text'}`}>{workout.title}</h4>
                  <p className="text-xs text-muted">{workout.day}</p>
                </div>
                {workout.title !== 'Rest' && (
                  <span className={`text-sm ${workout.color} bg-white/5 px-2 py-1 rounded-md`}>
                    {workout.duration}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WorkoutTracker;
