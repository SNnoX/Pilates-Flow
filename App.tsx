
import React, { useState, useEffect } from 'react';
import { authService } from './services/authService';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import WeeklyPlan from './pages/WeeklyPlan';
import Profile from './pages/Profile';
import ChangeGoal from './pages/ChangeGoal';
import Notifications from './pages/Notifications';
import Achievements from './pages/Achievements';
// ... existing imports
// ... existing imports
import Settings from './pages/Settings';
import EditProfile from './pages/EditProfile';
import Language from './pages/Language';
import Privacy from './pages/Privacy';
import HelpSupport from './pages/HelpSupport';
import Support from './pages/Support';
import ContactSupport from './pages/ContactSupport';
import WorkoutSession from './pages/WorkoutSession';
import AICoach from './pages/AICoach';
import DailyWorkoutPlan from './pages/DailyWorkoutPlan';
import Statistics from './pages/Statistics';
import CreativeStudio from './pages/CreativeStudio';
import WorkoutDetails from './pages/WorkoutDetails';
import AchievementModal from './components/AchievementModal';
import { UserProfile, TrainingPlan } from './types';


import { UserProvider } from './contexts/UserContext';

const App: React.FC = () => {
  // Local state for plan can remain if needed for non-user specific things, 
  // but ideally plan should also move to context or be fetched inside components.
  // For now, let's keep the focus on UserProvider wrapping.

  const [plan, setPlan] = useState<TrainingPlan | null>(() => {
    const key = `training_plan_user`; // Simplified for now as context handles user
    const saved = localStorage.getItem(key);
    try { return saved ? JSON.parse(saved) : null; } catch { return null; }
  });

  // Initialize Dark Mode
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <UserProvider>
      <Router>
        <div className="max-w-[430px] mx-auto min-h-screen relative shadow-2xl bg-background-light dark:bg-background-dark overflow-hidden">
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/workout/:day" element={<WorkoutDetails />} />
            <Route path="/workout-player/:id" element={<WorkoutSession />} />

            <Route path="/onboarding" element={<Onboarding />} />

            <Route path="/dashboard" element={<Dashboard plan={plan} />} />
            <Route path="/ai-coach" element={<AICoach />} />
            <Route path="/plan" element={<WeeklyPlan plan={plan} />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/workout-plan/:id" element={<DailyWorkoutPlan plan={plan} />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/change-goal" element={<ChangeGoal />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/settings/edit-profile" element={<EditProfile />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/settings/language" element={<Language />} />
            <Route path="/settings/privacy" element={<Privacy />} />
            <Route path="/settings/help" element={<HelpSupport />} />
            <Route path="/support" element={<Support />} />
            <Route path="/contact-support" element={<ContactSupport />} />

            <Route path="/studio" element={<CreativeStudio />} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
        <AchievementModal />
      </Router>
    </UserProvider>
  );
};

export default App;
