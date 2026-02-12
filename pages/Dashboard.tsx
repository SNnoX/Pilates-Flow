import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { useUser } from '../contexts/UserContext';
import { TrainingPlan } from '../types';
import { userService } from '../services/userService';
import { exerciseService } from '../services/exerciseService';
import Avatar from '../components/Avatar';

interface DashboardProps {
  plan: TrainingPlan | null; // Legacy, optional now
}

const Dashboard: React.FC<DashboardProps> = ({ plan }) => {
  const navigate = useNavigate();
  const { user } = useUser();
  const [journeyStatus, setJourneyStatus] = useState<any>(null);
  const [todayWorkout, setTodayWorkout] = useState<any>(null);



  useEffect(() => {
    // Determine status from LocalStorage
    const status = userService.getJourneyStatus();
    setJourneyStatus(status);

    if (status) {
      // Generate today's workout for display
      try {
        const workout = exerciseService.generateWorkout(status.currentDay, status.level as any);
        setTodayWorkout(workout);
      } catch (e) {
        console.error("Error creating workout:", e);
        // Fallback or leave null
      }
    }
  }, [user]); // Re-run when user updates

  if (!user) return null;

  // Calculate stats
  // const currentDay = journeyStatus?.currentDay || 1; // Defined below

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  // Calculate stats
  const currentDay = journeyStatus?.currentDay || 1;
  const progressPercent = Math.min(Math.round((currentDay / 30) * 100), 100);

  return (
    <div className="flex h-full min-h-screen w-full flex-col bg-[#f8f9fa] dark:bg-background-dark pb-32">
      {/* Header */}
      <div className="flex items-center justify-between p-6 mt-4">
        <div className="flex items-center gap-3">
          <Avatar size="lg" className="border-2 border-white dark:border-white/20 shadow-sm" />
          <h2 className="text-[#0d1b13] dark:text-white text-2xl font-black tracking-tight">
            Hola, {user.name}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/achievements')}
            className="size-12 bg-white dark:bg-white/5 rounded-full flex items-center justify-center shadow-sm border border-gray-100 dark:border-white/10 active:scale-90 transition-all relative text-yellow-500"
          >
            <span className="material-symbols-outlined !text-[26px]">emoji_events</span>
          </button>
          <button
            onClick={() => navigate('/notifications')}
            className="size-12 bg-white dark:bg-white/5 rounded-full flex items-center justify-center shadow-sm border border-gray-100 dark:border-white/10 active:scale-90 transition-all relative"
          >
            <span className="material-symbols-outlined text-gray-800 dark:text-white">notifications</span>
            <div className="absolute top-3 right-3 size-2.5 bg-red-400 rounded-full border-2 border-white dark:border-[#1a1622]"></div>
          </button>
        </div>
      </div>

      <main className="flex-1 px-6 space-y-6">
        {/* Resumen del Plan (Jornada) */}
        <div className="bg-white dark:bg-[#1a1622] rounded-[2.5rem] p-6 shadow-sm border border-gray-50 dark:border-white/5 relative overflow-hidden active:scale-[0.99] transition-transform">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-primary text-[10px] font-black uppercase tracking-widest mb-1">Tu Objetivo Actual</p>
              <h3 className="text-[#0d1b13] dark:text-white text-2xl font-black capitalize">
                {user.goal.replace('_', ' ')}
              </h3>
            </div>
            <div className="size-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <span className="material-symbols-outlined !text-3xl">accessibility_new</span>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex justify-between items-center text-[12px] font-bold">
              <span className="text-gray-400">Nivel {{ 'Iniciante': 'Principiante', 'Intermediario': 'Intermedio', 'Avancado': 'Avanzado' }[journeyStatus?.level as string] || 'Principiante'} • Día {currentDay}</span>
              <span className="text-[#0d1b13] dark:text-white">{progressPercent}%</span>
            </div>
            <div className="h-2.5 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(184,130,255,0.5)]"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Entrenamiento de Hoy (Dynamic) */}
        <div className="bg-white dark:bg-[#1a1622] rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-50 dark:border-white/5 active:scale-[0.99] transition-transform group">
          <div className="relative h-56 overflow-hidden">
            <img
              src={todayWorkout?.image || exerciseService.getExerciseImage(todayWorkout?.exercises[0]?.category) || "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80"}
              className="size-full object-cover group-hover:scale-105 transition-transform duration-700"
              alt="Workout"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-primary text-white text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wider shadow-lg">
                RECOMENDADO
              </span>
            </div>
            {todayWorkout && (
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded text-[10px] font-bold uppercase">
                  {todayWorkout.total_duration_min} min
                </span>
                <span className="bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded text-[10px] font-bold uppercase">
                  {{ 'Iniciante': 'Principiante', 'Intermediario': 'Intermedio', 'Avancado': 'Avanzado' }[journeyStatus?.level as string] || 'Principiante'}
                </span>
              </div>
            )}
          </div>
          <div className="p-6">
            <h4 className="text-[#0d1b13] dark:text-white text-xl font-black mb-1 leading-tight">
              {todayWorkout?.title || `Entrenamiento del Día ${currentDay}`}
            </h4>
            <p className="text-gray-400 text-[11px] font-bold mb-5 flex items-center gap-1">
              Siguiente Paso • Quema calorías
            </p>
            <button
              onClick={() => navigate(`/workout/${currentDay}`)} // Navigates to WorkoutDetails (Pre-workout)
              className="w-full bg-primary hover:bg-primary/95 hover:shadow-primary/30 py-4 rounded-full text-white font-black flex items-center justify-center gap-2 transition-all active:scale-[0.97] shadow-lg shadow-primary/20"
            >
              <span className="material-symbols-outlined fill-1 !text-xl">play_circle</span>
              INICIAR ENTRENAMIENTO
            </button>
          </div>
        </div>


        {/* Acceso Rápido */}
        <div className="space-y-4">
          <h3 className="text-[#0d1b13] dark:text-white text-md font-black px-1">Acceso rápido</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Mi Jornada', icon: 'map', path: '/plan' },
              { label: 'Coach IA', icon: 'smart_toy', path: '/ai-coach' },
              { label: 'Mi Perfil', icon: 'account_circle', path: '/profile' },
              { label: 'Estadísticas', icon: 'monitoring', path: '/statistics' },
            ].map((item, i) => (
              <button
                key={i}
                onClick={() => navigate(item.path)}
                className="bg-white dark:bg-[#1a1622] p-5 rounded-[1.5rem] border border-gray-50 dark:border-white/5 shadow-sm flex flex-col items-start gap-4 active:scale-95 transition-all text-left hover:border-primary/30 h-28 justify-between"
              >
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:rotate-6 transition-transform">
                  <span className="material-symbols-outlined !text-xl">{item.icon}</span>
                </div>
                <span className="text-[#0d1b13] dark:text-white font-bold text-xs">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Streak & Achievements (Wide Card) */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-[#1a1622] p-5 rounded-[1.5rem] border border-gray-50 dark:border-white/5 shadow-sm flex flex-col items-center justify-center text-center gap-2">
            <span className="material-symbols-outlined text-orange-500 text-3xl animate-pulse">local_fire_department</span>
            <div>
              <span className="block text-2xl font-black text-[#0d1b13] dark:text-white">{user.streak_atual || 0}</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase">Días Seguidos</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/achievements')}
            className="bg-white dark:bg-[#1a1622] p-5 rounded-[1.5rem] border border-gray-50 dark:border-white/5 shadow-sm flex flex-col items-center justify-center text-center gap-2 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-yellow-500 text-3xl">emoji_events</span>
            <div>
              <span className="block text-2xl font-black text-[#0d1b13] dark:text-white">{user.conquistas?.length || 0}</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase">Logros</span>
            </div>
          </button>
        </div>
      </main>
      <BottomNav />
    </div>
  );
};

export default Dashboard;
