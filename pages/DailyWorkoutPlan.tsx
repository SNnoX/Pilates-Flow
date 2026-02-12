
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TrainingPlan } from '../types';

interface DailyWorkoutPlanProps {
  plan: TrainingPlan | null;
}

const DailyWorkoutPlan: React.FC<DailyWorkoutPlanProps> = ({ plan }) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Buscar dados reais do plano se disponível
  const dayNumber = parseInt(id || '1');
  const dayData = plan?.weeks[0].days.find(d => d.day === dayNumber);

  const currentWorkout = dayData?.workout[0] || {
    title: 'Fundamentos de Respiración',
    duration: '15 min',
    level: 'Principiante',
    focus: 'Core',
    thumbnail: 'https://images.unsplash.com/photo-1518611012118-29a8d63ee062?auto=format&fit=crop&q=80'
  };

  const exercises = [
    { name: 'Respiración Diafragmática', reps: '10 ciclos', time: '2 min' },
    { name: 'The Hundred (Cien)', reps: '10 ciclos', time: '3 min' },
    { name: 'Roll Up (Enrollamiento)', reps: '8 reps', time: '4 min' },
    { name: 'Single Leg Stretch', reps: '12 reps', time: '3 min' },
    { name: 'Spine Stretch Forward', reps: '5 reps', time: '3 min' },
  ];

  return (
    <div className="flex h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Header com Imagem */}
      <div className="relative h-1/2 w-full">
        <img src={currentWorkout.thumbnail} className="size-full object-cover animate-in fade-in duration-1000" alt={currentWorkout.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark via-transparent to-black/20"></div>

        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 size-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/20 active:scale-90 transition-all hover:bg-white/30"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
      </div>

      {/* Conteúdo */}
      <div className="flex-1 -mt-12 relative z-10 bg-background-light dark:bg-background-dark rounded-t-[3rem] p-8 overflow-y-auto no-scrollbar shadow-[0_-20px_40px_rgba(0,0,0,0.1)]">
        <div className="space-y-6 pb-32 animate-in slide-in-from-bottom-8 duration-700">
          <div className="space-y-2">
            <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">Entrenamiento del Día {id}</p>
            <h1 className="text-3xl font-black text-[#0d1b13] dark:text-white leading-tight tracking-tighter">{currentWorkout.title}</h1>
          </div>

          <div className="flex gap-3">
            {[
              { label: currentWorkout.duration, icon: 'schedule' },
              { label: currentWorkout.focus || 'Pilates', icon: 'bolt' },
              { label: currentWorkout.level || 'Todos', icon: 'signal_cellular_alt' }
            ].map((chip, i) => (
              <div key={i} className="flex items-center gap-1.5 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-xl border border-black/5 dark:border-white/5 hover:scale-105 transition-transform cursor-default">
                <span className="material-symbols-outlined text-sm text-primary">{chip.icon}</span>
                <span className="text-[10px] font-black dark:text-white uppercase tracking-tighter">{chip.label}</span>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-[#0d1b13] dark:text-white text-xs font-black uppercase tracking-widest px-1">Rutina de Ejercicios</h3>
            <div className="space-y-3">
              {exercises.map((ex, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 bg-white dark:bg-[#1a2e23] border border-black/5 dark:border-white/5 rounded-3xl group hover:border-primary/50 transition-all duration-300 active:scale-[0.98] shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-black text-xs group-hover:bg-primary group-hover:text-white transition-colors">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-black dark:text-white group-hover:text-primary transition-colors">{ex.name}</h4>
                      <p className="text-[10px] text-gray-400 font-bold">{ex.reps}</p>
                    </div>
                  </div>
                  <div className="text-[10px] font-black text-gray-400 group-hover:text-primary transition-colors">
                    {ex.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Botão Flutuante Inferior */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/95 dark:via-background-dark/95 to-transparent z-20">
        <button
          onClick={() => navigate(`/workout/${id}`)}
          className="w-full bg-primary hover:bg-primary/95 py-5 rounded-3xl text-black font-black text-lg shadow-2xl shadow-primary/30 flex items-center justify-center gap-2 active:scale-95 transition-all group"
        >
          <span className="material-symbols-outlined fill-1 group-hover:scale-125 transition-transform">play_arrow</span>
          INICIAR AHORA
        </button>
      </div>
    </div>
  );
};

export default DailyWorkoutPlan;
