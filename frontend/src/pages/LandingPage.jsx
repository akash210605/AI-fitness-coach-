import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Brain, Target, ArrowRight, Zap, TrendingUp } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Navbar Placeholder */}
      <nav className="absolute top-0 w-full p-6 flex justify-between items-center max-w-7xl mx-auto z-10">
        <div className="flex items-center space-x-2">
          <Activity className="text-primary" size={28} />
          <span className="text-2xl font-bold text-text tracking-tight">AIFitness</span>
        </div>
        <div className="flex space-x-4">
          <Link to="/login" className="px-6 py-2 rounded-full text-text hover:bg-white/5 transition-colors font-medium">Log in</Link>
          <Link to="/register" className="px-6 py-2 rounded-full bg-white text-background font-semibold hover:bg-white/90 transition-colors">Sign up</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="text-center z-10 max-w-4xl px-4 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-primary/30 mb-8">
            <span className="flex h-2 w-2 bg-accent rounded-full animate-pulse"></span>
            <span className="text-sm text-text font-medium">Your Personal AI Coach</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-text mb-6 tracking-tight leading-tight">
            Build Your Dream Body with <br />
            <span className="text-gradient">Artificial Intelligence</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop guessing. Get personalized, realistic workout and budget-friendly nutrition plans adapted to your progress every single week.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/register" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-primary rounded-full hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              Start Your Journey
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link to="/login" className="px-8 py-4 font-bold text-text glass rounded-full hover:bg-white/10 transition-colors">
              View Demo
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 mt-24 z-10">
        {[
          { icon: Brain, title: 'Smart AI Coach', desc: 'Ask questions, get realistic timelines, and receive adaptive weekly feedback.' },
          { icon: Target, title: 'Budget Diet Plans', desc: 'Affordable, localized meal plans focusing on high protein within your budget.' },
          { icon: TrendingUp, title: 'Progress Tracking', desc: 'Log your workouts and track your consistency with beautiful analytics.' }
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
            className="glass-card flex flex-col items-center text-center p-8"
          >
            <div className="h-14 w-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
              <feature.icon className="text-primary" size={28} />
            </div>
            <h3 className="text-xl font-bold text-text mb-3">{feature.title}</h3>
            <p className="text-muted leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
