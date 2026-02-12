import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { useUser } from '../contexts/UserContext';
import { userService } from '../services/userService';
import { UserStats } from '../types';

const Statistics: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (user) {
      const data = userService.getUserStats();
      setStats(data);

      // Listen for updates
      const handleUpdate = () => {
        setStats(userService.getUserStats());
      };

      window.addEventListener('user_stats_updated', handleUpdate);
      setTimeout(() => setAnimate(true), 100);

      return () => {
        window.removeEventListener('user_stats_updated', handleUpdate);
      };
    }
  }, [user]);

  if (!user || !stats) return null;

  const focusData = [
    { area: 'core', label: 'Core', color: 'bg-purple-500', text: 'text-purple-500', bg: 'bg-purple-500/10' },
    { area: 'postura', label: 'Postura', color: 'bg-green-500', text: 'text-green-500', bg: 'bg-green-500/10' },
    { area: 'mobilidade', label: 'Movilidad', color: 'bg-sky-400', text: 'text-sky-400', bg: 'bg-sky-400/10' },
  ];

  const badgesList = [
    { id: 'first_workout', label: 'Primero', icon: 'emoji_events', color: 'bg-orange-400' },
    { id: 'seven_days', label: '7 Días', icon: 'date_range', color: 'bg-blue-500' },
    { id: 'posture_master', label: 'Maestro de Postura', icon: 'accessibility_new', color: 'bg-green-500' },
    { id: 'core_active', label: 'Core Activo', icon: 'fitness_center', color: 'bg-purple-500' }
  ];

  return (
    <div className="flex h-full min-h-screen w-full flex-col bg-[#f8f9fa] dark:bg-background-dark pb-32">
      <div className="flex items-center justify-between p-6 mt-4">
        <button onClick={() => navigate('/dashboard')} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined text-[#0d1b13] dark:text-white">arrow_back</span>
        </button>
        <h2 className="text-[#0d1b13] dark:text-white text-xl font-black tracking-tight">Estadísticas</h2>
        <div className="w-10"></div>
      </div>

      <main className="flex-1 px-6 space-y-8">

        {/* SEÇÃO 0: RESUMO GERAL (Treinos, Minutos, Streak, Record) */}
        <div className="grid grid-cols-2 gap-4">
          {/* Workouts Count */}
          <div className="bg-white dark:bg-[#1a1622] p-6 rounded-[2rem] border border-gray-50 dark:border-white/5 shadow-sm flex flex-col items-center justify-center text-center gap-2">
            <div className="size-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-500 mb-1">
              <span className="material-symbols-outlined">fitness_center</span>
            </div>
            <div>
              <span className="block text-3xl font-black text-[#0d1b13] dark:text-white tracking-tighter leading-none mb-1">
                {stats.completed_workouts.length}
              </span>
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Entrenamientos</span>
            </div>
          </div>

          {/* Total Minutes */}
          <div className="bg-white dark:bg-[#1a1622] p-6 rounded-[2rem] border border-gray-50 dark:border-white/5 shadow-sm flex flex-col items-center justify-center text-center gap-2">
            <div className="size-10 rounded-full bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center text-orange-500 mb-1">
              <span className="material-symbols-outlined">local_fire_department</span>
            </div>
            <div>
              <span className="block text-3xl font-black text-[#0d1b13] dark:text-white tracking-tighter leading-none mb-1">
                {Math.round(stats.completed_workouts.reduce((acc, curr) => acc + (curr.duration || 0), 0))}
              </span>
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Minutos</span>
            </div>
          </div>

          {/* Metrics Row 2 (Streak & Record) */}
          <div className="col-span-2 bg-white dark:bg-[#1a1622] p-5 rounded-[2rem] border border-gray-50 dark:border-white/5 shadow-sm flex items-center justify-around">
            <div className="flex flex-col items-center gap-1">
              <div className="size-8 rounded-full bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center text-purple-500 mb-1">
                <span className="material-symbols-outlined !text-lg">bolt</span>
              </div>
              <span className="text-2xl font-black text-[#0d1b13] dark:text-white tracking-tighter leading-none">{user.streak_atual || 0}</span>
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Racha Actual</span>
            </div>
            <div className="w-px h-10 bg-gray-100 dark:bg-white/5"></div>
            <div className="flex flex-col items-center gap-1">
              <div className="size-8 rounded-full bg-yellow-50 dark:bg-yellow-500/10 flex items-center justify-center text-yellow-500 mb-1">
                <span className="material-symbols-outlined !text-lg">emoji_events</span>
              </div>
              <span className="text-2xl font-black text-[#0d1b13] dark:text-white tracking-tighter leading-none">{user.maior_streak || 0}</span>
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Récord</span>
            </div>
          </div>
        </div>

        {/* SEÇÃO 2: FOCO DO TREINAMENTO */}
        <div className="bg-white dark:bg-[#1a1622] rounded-[2.5rem] p-6 shadow-sm border border-gray-50 dark:border-white/5">
          <h3 className="text-[#0d1b13] dark:text-white font-black text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-gray-400">pie_chart</span>
            Enfoque del Entrenamiento
          </h3>
          <div className="space-y-6">
            {focusData.map((item) => {
              const value = stats.focus_progress[item.area as keyof typeof stats.focus_progress] || 0;
              return (
                <div key={item.area} className="space-y-2">
                  <div className="flex justify-between items-end text-xs font-black">
                    <span className={`uppercase tracking-wider ${item.text}`}>{item.label}</span>
                    <span className="text-[#0d1b13] dark:text-white text-lg">{value}%</span>
                  </div>
                  <div className="h-3 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-[1500ms] shadow-sm relative`}
                      style={{ width: animate ? `${value}%` : '0%' }}
                    >
                      <div className="absolute right-0 top-0 bottom-0 w-full bg-gradient-to-l from-white/20 to-transparent"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SEÇÃO 3: CONQUISTAS (BADGES) */}
        <div>
          <h3 className="text-[#0d1b13] dark:text-white text-sm font-black uppercase tracking-wider mb-4 px-1 flex items-center gap-2">
            <span className="material-symbols-outlined text-gray-400">workspace_premium</span>
            Logros
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {badgesList.map((badge) => {
              const isUnlocked = stats.badges[badge.id];
              return (
                <div key={badge.id} className={`flex flex-col items-center gap-2 group ${!isUnlocked ? 'opacity-40 grayscale' : ''}`}>
                  <div className={`aspect-square w-full ${badge.color} rounded-2xl flex items-center justify-center text-white shadow-md transition-transform ${isUnlocked ? 'group-hover:scale-105 group-active:scale-95' : ''}`}>
                    <span className="material-symbols-outlined !text-2xl fill-1 drop-shadow-sm">{badge.icon}</span>
                  </div>
                  <span className="text-[9px] font-black text-center text-[#0d1b13] dark:text-white uppercase leading-tight">{badge.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* SEÇÃO 1: LISTA DE TREINOS CONCLUÍDOS */}
        <div className="space-y-4">
          <h3 className="text-[#0d1b13] dark:text-white text-sm font-black uppercase tracking-wider px-1 flex items-center gap-2">
            <span className="material-symbols-outlined text-gray-400">history</span>
            Historial
          </h3>

          <div className="space-y-3">
            {stats.completed_workouts && stats.completed_workouts.length > 0 ? (
              [...stats.completed_workouts].reverse().map((workout, index) => (
                <div key={index} className="bg-white dark:bg-[#1a1622] p-4 rounded-3xl flex items-center justify-between border border-gray-50 dark:border-white/5 animate-in fade-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: `${index * 50}ms` }}>
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-2xl bg-[#f0fdf4] dark:bg-green-500/10 flex items-center justify-center text-green-500 shadow-sm">
                      <span className="material-symbols-outlined">check</span>
                    </div>
                    <div>
                      <h4 className="text-[#0d1b13] dark:text-white font-black text-sm">Día {workout.day_number} <span className="text-gray-400 font-bold text-xs uppercase tracking-wide ml-1">• {workout.level || 'Principiante'}</span></h4>
                      <p className="text-[11px] text-gray-400 font-bold uppercase mt-0.5">{new Date(workout.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-black text-[#0d1b13] dark:text-white">{Math.round(workout.duration)} min</span>
                    <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full mt-1 ${workout.focus === 'core' ? 'bg-purple-100 text-purple-600' :
                      workout.focus === 'postura' ? 'bg-green-100 text-green-600' :
                        'bg-sky-100 text-sky-600'
                      }`}>
                      {workout.focus}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 opacity-50">
                <span className="material-symbols-outlined text-4xl mb-2">history_toggle_off</span>
                <p className="text-xs font-bold uppercase">Ningún entrenamiento registrado aún</p>
              </div>
            )}
          </div>
        </div>



        {/* SIMULAÇÃO DE TREINO (DEV MODE) */}
        <div className="pb-8">
          <button
            onClick={() => {
              const dayInput = prompt("Día del Entrenamiento (ej: 1):", "1");
              if (!dayInput) return;

              const durationInput = prompt("Duración en minutos:", "15");
              if (!durationInput) return;

              const focusInput = prompt("Enfoque (core, postura, mobilidade):", "core");
              if (!focusInput) return;

              const focusNormalized = focusInput.toLowerCase();
              if (!['core', 'postura', 'mobilidade'].includes(focusNormalized)) {
                alert("Enfoque inválido. Use: core, postura ou mobilidade.");
                return;
              }

              userService.registerWorkoutCompletion(
                parseInt(dayInput),
                parseInt(durationInput),
                focusNormalized as any,
                'Principiante'
              );
              alert("¡Entrenamiento registrado con éxito!");
            }}
            className="w-full py-4 bg-gray-100 dark:bg-white/10 rounded-2xl text-xs font-bold text-gray-500 uppercase tracking-widest hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
          >
            Simular Entrenamiento (Prueba)
          </button>
        </div>

      </main >

      <BottomNav />
    </div >
  );
};

export default Statistics;
