import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, Activity } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { email, password } = formData;
  
  const navigate = useNavigate();
  const { login, user, isLoading, isError, isSuccess, message, reset } = useAuthStore();

  useEffect(() => {
    if (isSuccess || user) {
      if (user?.isOnboardingComplete) {
        navigate('/dashboard');
      } else {
        navigate('/onboarding');
      }
    }
    reset();
  }, [user, isSuccess, navigate, reset]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    login({ email, password });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <Link to="/" className="absolute top-8 left-8 flex items-center space-x-2">
        <Activity className="text-primary" size={28} />
        <span className="text-2xl font-bold text-text">AIFitness</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="mx-auto w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
            <LogIn className="text-primary" size={24} />
          </div>
          <h2 className="text-3xl font-bold text-text mb-2">Welcome Back</h2>
          <p className="text-muted">Log in to continue your fitness journey</p>
        </div>

        {isError && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-6 text-sm text-center">
            {message}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-muted mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" size={18} />
              <input
                type="email"
                name="email"
                value={email}
                onChange={onChange}
                className="w-full bg-card/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-text placeholder-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-muted mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" size={18} />
              <input
                type="password"
                name="password"
                value={password}
                onChange={onChange}
                className="w-full bg-card/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-text placeholder-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] disabled:opacity-50 flex justify-center items-center"
          >
            {isLoading ? <span className="animate-spin w-5 h-5 border-2 border-white/20 border-t-white rounded-full"></span> : 'Log In'}
          </button>
        </form>

        <p className="mt-6 text-center text-muted text-sm">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary hover:text-blue-400 font-medium transition-colors">
            Sign up here
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
