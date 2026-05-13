import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layouts
import MainLayout from './layouts/MainLayout';

// Pages
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import DietPlanner from './pages/DietPlanner';
import WorkoutTracker from './pages/WorkoutTracker';
import AICoach from './pages/AICoach';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/onboarding" element={<Onboarding />} />
        
        {/* Protected Routes inside Layout */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/diet" element={<DietPlanner />} />
          <Route path="/workouts" element={<WorkoutTracker />} />
          <Route path="/ai-coach" element={<AICoach />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
