import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../services/userService';
import { exerciseService } from '../services/exerciseService';
import { UserProfile, WorkoutDetail } from '../types';
import BottomNav from '../components/BottomNav';

const WeeklyPlan: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [journeyStatus, setJourneyStatus] = useState<any>(null);
  const [weekWorkouts, setWeekWorkouts] = useState<WorkoutDetail[]>([]);
  const [currentWeek, setCurrentWeek] = useState(1);

  // Load User Data
  useEffect(() => {
    const status = userService.getJourneyStatus();
    const currentUser = userService.initUserData(); // Ensure sync

    if (currentUser && status) {
      setUser(currentUser);
      setJourneyStatus(status);

      // Calculate current week based on current day (1-7 = Week 1, 8-14 = Week 2, etc.)
      const textDay = status.currentDay;
      const calculatedWeek = Math.ceil(textDay / 7);
      setCurrentWeek(calculatedWeek);
    }
  }, []);

  // Load Workouts for the ENTIRE 30-day journey
  useEffect(() => {
    if (journeyStatus && user) {
      const level = journeyStatus.level;
      const loadedWorkouts: WorkoutDetail[] = [];
      // Generate all 30 days
      for (let d = 1; d <= 30; d++) {
        loadedWorkouts.push(exerciseService.generateWorkout(d, level));
      }
      setWeekWorkouts(loadedWorkouts);
    }
  }, [journeyStatus, user]); // Removed currentWeek dep

  if (!user || !journeyStatus) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  // Progress Calculation 
  // We calculate progress based on TARGETS for the current week or Total Journey?
  // Prompt says "progresso = (total_treinos_concluidos_da_semana / total_treinos_da_semana) * 100"
  // Let's implement specifically for the displayed week.

  const startDay = (currentWeek - 1) * 7 + 1;
  const endDay = Math.min(startDay + 6, 30);
  const totalDaysInWeek = endDay - startDay + 1;

  // Count how many of THESE specific days are in 'treinos_concluidos'
  // treinos_concluidos stores objects { dia: number, ... }
  const completedHistory = user.treinos_concluidos || [];
  const completedInThisWeek = weekWorkouts.filter(w =>
    completedHistory.some(h => h.dia === w.dayNumber && h.nivel === journeyStatus.level)
  ).length;

  const progressPercent = Math.round((completedInThisWeek / totalDaysInWeek) * 100);

  // Handlers
  const handleStartWorkout = (day: number) => {
    navigate(`/workout/${day}`);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-background-dark pb-24">
      {/* Header Section */}
      <div className="px-6 pt-8 pb-6 bg-white dark:bg-background-dark sticky top-0 z-10 shadow-sm transition-colors">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tu Rutina</h1>
          {/* Level Selector */}
          <div className="flex bg-gray-100 dark:bg-white/5 rounded-lg p-1">
            {['Iniciante', 'Intermediario', 'Avancado'].map((lvl) => {
              const isActive = (journeyStatus?.level || 'Iniciante') === lvl;
              const labelMap: Record<string, string> = { 'Iniciante': 'Principiante', 'Intermediario': 'Intermedio', 'Avancado': 'Avanzado' };
              return (
                <button
                  key={lvl}
                  onClick={() => {
                    userService.setLevel(lvl as any);
                    // Force update local state immediately so UI reflects change
                    const newStatus = userService.getJourneyStatus();
                    setJourneyStatus(newStatus);
                  }}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all ${isActive ? 'bg-white dark:bg-primary dark:text-white text-purple-600 shadow-sm' : 'text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300'
                    }`}
                >
                  {labelMap[lvl].slice(0, 3)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <span className="text-purple-600 dark:text-primary font-bold text-xs tracking-wider uppercase">
            {{ 'Iniciante': 'PRINCIPIANTE', 'Intermediario': 'INTERMEDIO', 'Avancado': 'AVANZADO' }[journeyStatus?.level as string] || 'PRINCIPIANTE'} | 30 DÍAS
          </span>
        </div>

        {/* Mission Progress Bar */}
        <div className="mb-2 flex justify-between items-end">
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400 tracking-wide">PROGRESO</span>
          {/* Logic: dia_atual / 30 */}
          <span className="text-xs font-bold text-purple-600 dark:text-primary">
            {journeyStatus?.currentDay || 1} / 30 DÍAS
          </span>
        </div>
        <div className="h-2 w-full bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-purple-500 dark:bg-primary rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((journeyStatus?.currentDay || 1) / 30) * 100}%` }}
          />
        </div>
      </div>

      {/* Workouts List */}
      <div className="px-5 space-y-6 mt-2">
        {weekWorkouts.map((workout) => {
          // Logic for state
          const isCompleted = completedHistory.some(h => h.dia === workout.dayNumber && h.nivel === journeyStatus.level);
          // "Available" means: The day is <= availableDay.
          // Note: journeyStatus.availableDay is the furthest unlocked day.
          const isUnlocked = workout.dayNumber <= journeyStatus.availableDay;
          // "Locked" is strictly future days
          const isLocked = !isUnlocked;

          // Current Active Day logic: It is exactly the journeyStatus.currentDay
          // AND not completed yet (usually). Or simply emphasize it.
          // Prompt says: "Dia liberado (atual): dia == dia_atual[nivel]"
          const isToday = workout.dayNumber === journeyStatus.currentDay;

          // Image logic (using exercise images or placeholders)
          // Ideally we'd have specific covers for "Day 1", "Day 2". 
          // We'll use a nice placeholder or the first exercise image.
          const coverImage = workout.image || exerciseService.getExerciseImage(workout.exercises[0]?.category);

          // Focus Label - derived from first exercise category or majority
          const focusLabel = workout.exercises[0]?.category || "Cuerpo Completo";

          return (
            <div
              key={workout.id}
              className={`
                        relative flex flex-col rounded-3xl overflow-hidden shadow-lg transition-all duration-300 border border-transparent dark:border-white/10 dark:shadow-[0_0_15px_-5px_rgba(255,255,255,0.1)]
                        ${isLocked ? 'grayscale opacity-80' : 'bg-white dark:bg-[#1a1622]'}
                        ${isToday ? 'ring-2 ring-purple-500 dark:ring-primary ring-offset-2 dark:ring-offset-background-dark' : ''}
                    `}
            >
              {/* Top Image Section */}
              <div className="h-32 w-full relative">
                <img
                  src={coverImage}
                  alt={workout.title}
                  className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Top Text Overlay */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                  <span className="bg-black/30 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {workout.total_duration_min} min • {focusLabel}
                  </span>
                  {isLocked && (
                    <span className="text-white/80 bg-black/40 p-1 rounded-full">
                      <span className="material-symbols-outlined text-lg">lock</span>
                    </span>
                  )}
                  {isCompleted && (
                    <span className="bg-green-500/90 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">check</span>
                      COMPLETADO
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Content Section */}
              <div className="p-5 bg-white dark:bg-[#1a1622] relative transition-colors">
                <div className="mb-4">
                  <h3 className={`text-xl font-bold mb-1 ${isLocked ? 'text-gray-400 dark:text-gray-600' : 'text-gray-800 dark:text-white'}`}>
                    {workout.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                    Día {workout.dayNumber} de 30
                  </p>
                </div>

                {/* Action Buttons */}
                {!isLocked && (
                  <button
                    onClick={() => handleStartWorkout(workout.dayNumber)}
                    className={`
                                    w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all active:scale-95
                                    ${isCompleted
                        ? 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30 hover:bg-purple-100 dark:hover:bg-purple-900/30'
                        : 'bg-purple-600 dark:bg-primary text-white shadow-purple-200 dark:shadow-none shadow-xl hover:bg-purple-700 dark:hover:bg-primary/90'}
                                `}
                  >
                    {isCompleted ? 'REPETIR ENTRENAMIENTO' : 'COMENZAR ENTRENAMIENTO'}
                  </button>
                )}

                {isLocked && (
                  <div className="w-full py-3.5 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-gray-500 text-center font-bold text-sm flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm">lock</span>
                    BLOQUEADO
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Spacer for bottom nav if exists */}
      <div className="h-20" />
      <BottomNav />
    </div>
  );
};
export default WeeklyPlan;
