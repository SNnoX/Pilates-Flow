
import { authService } from './authService';
import { UserProfile } from '../types';

export const userService = {
    // Called on App init or Dashboard load to sync time-based logic
    initUserData: () => {
        let user = authService.getCurrentUser();
        if (!user) return null;

        let needsUpdate = false;
        const now = new Date();
        const updates: any = {};

        // 1. Ensure object structure exists (migration)
        if (!user.dia_atual) {
            updates.dia_atual = { Iniciante: user.dia_atual_iniciante || 1, Intermediario: user.dia_atual_intermediario || 1, Avancado: user.dia_atual_avancado || 1 };
            needsUpdate = true;
        }
        if (!user.data_inicio) {
            updates.data_inicio = {
                Iniciante: user.data_inicio_iniciante || null,
                Intermediario: user.data_inicio_intermediario || null,
                Avancado: user.data_inicio_avancado || null
            };
            needsUpdate = true;
        }
        if (!user.streak_atual) { updates.streak_atual = 0; needsUpdate = true; }
        if (!user.treinos_concluidos) { updates.treinos_concluidos = []; needsUpdate = true; }

        if (needsUpdate) {
            user = { ...user, ...updates };
        }

        // 2. Logic: Auto-calculate Days
        // STRICT VALIDATION: Ensure level is one of the valid keys
        let level = user.nivel_selecionado || 'Iniciante';
        const validLevels = ['Iniciante', 'Intermediario', 'Avancado'];
        if (!validLevels.includes(level)) {
            // Map legacy/wrong values
            const map: Record<string, string> = { 'principiante': 'Iniciante', 'intermedio': 'Intermediario', 'avanzado': 'Avancado' };
            level = (map[level] || 'Iniciante') as any;
            needsUpdate = true;
            updates.nivel_selecionado = level;
            user.nivel_selecionado = level;
        }

        const updatedDataInicio = { ...user.data_inicio };
        const updatedDiaAtual = { ...user.dia_atual };

        // If current level has no start date, set it to TODAY
        if (!updatedDataInicio[level]) {
            updatedDataInicio[level] = now.toISOString();
            needsUpdate = true;
            updates.data_inicio = updatedDataInicio;
            user.data_inicio = updatedDataInicio;
        }

        // Calculate Days Passed
        if (updatedDataInicio[level]) {
            const start = new Date(updatedDataInicio[level]!);
            const diffTime = Math.abs(now.getTime() - start.getTime());
            const daysPassed = Math.floor(diffTime / (1000 * 60 * 60 * 24));

            // Day Available = Days Passed + 1 (Day 1 is 0 days passed)
            // Cap at 30
            const calculatedDay = Math.min(daysPassed + 1, 30);

            if (calculatedDay > updatedDiaAtual[level]) {
                updatedDiaAtual[level] = calculatedDay;
                needsUpdate = true;
                updates.dia_atual = updatedDiaAtual;
                user.dia_atual = updatedDiaAtual;
            }
        }

        // 3. Logic: Reset Streak if missed yesterday (older than 1 day)
        // Check last workout
        if (user.ultima_data_treino && user.streak_atual > 0) {
            const last = new Date(user.ultima_data_treino);
            const diffLast = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));

            if (diffLast >= 2) {
                updates.streak_atual = 0;
                needsUpdate = true;
                user.streak_atual = 0;
            }
        }

        if (needsUpdate) {
            // SINGLE SAVE POINT - NO RECURSION
            const finalUser = authService.updateCurrentUser(updates);
            return finalUser || user;
        }

        return user;
    },

    getJourneyStatus: () => {
        // Ensure data is fresh
        const user = userService.initUserData();
        if (!user) return null;

        const level = user.nivel_selecionado;
        return {
            level: level,
            availableDay: user.dia_atual[level],
            currentDay: user.dia_atual[level],
            startDate: user.data_inicio[level]
        };
    },

    getTrainingFocus: () => {
        const stats = userService.getUserStats();
        return {
            core: stats.focus_progress.core || 0,
            postura: stats.focus_progress.postura || 0,
            mobilidade: stats.focus_progress.mobilidade || 0,
            total_sessions_completed: stats.completed_workouts.length,
            last_updated: new Date().toISOString()
        };
    },

    completeJourneyDay: (day: number) => {
        const user = authService.getCurrentUser();
        if (!user) return;

        const level = user.nivel_selecionado;
        const now = new Date();

        // 1. Update History
        const duration = 15; // Avg duration estimate
        const historyItem = {
            nivel: level,
            dia: day,
            data: now.toISOString(),
            duracao: duration
        };

        const newHistory = [...(user.treinos_concluidos || []), historyItem];
        const newTotalMinutes = (user.tempo_total_treinado_min || 0) + duration;

        // 2. Update Streak
        let newStreak = user.streak_atual || 0;
        const lastDate = user.ultima_data_treino ? new Date(user.ultima_data_treino) : null;

        const isSameDay = lastDate && lastDate.toDateString() === now.toDateString();
        const isYesterday = lastDate && (
            Math.floor((now.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)) === 1
        );

        if (!isSameDay) {
            if (isYesterday || newStreak === 0) {
                newStreak += 1;
            } else if (!isYesterday && !lastDate) {
                newStreak = 1; // First ever
            } else if (!isYesterday) {
                newStreak = 1; // Broken streak, restart
            }
        }

        const newMaxStreak = Math.max(newStreak, user.maior_streak || 0);

        // 3. Logic: Advance Day (Unlock Next Level)
        // If the user just finished the workout for their CURRENT locked day, advance it.
        const currentLevelDay = user.dia_atual?.[level] || 1;
        let newDiaAtual = user.dia_atual || { Iniciante: 1, Intermediario: 1, Avancado: 1 };

        if (day === currentLevelDay && currentLevelDay < 30) {
            newDiaAtual = {
                ...newDiaAtual,
                [level]: currentLevelDay + 1
            };
        }

        // 4. Update Sync Fields (Legacy support)
        const updates: Partial<UserProfile> = {
            treinos_concluidos: newHistory,
            tempo_total_treinado_min: newTotalMinutes,
            streak_atual: newStreak,
            maior_streak: newMaxStreak,
            ultima_data_treino: now.toISOString(),
            dia_atual: newDiaAtual, // Save the new day

            // Legacy aliases
            achievements: user.conquistas || [], // Will be updated by checkAchievements
            workoutsDone: newHistory.length,
            totalMinutes: newTotalMinutes,
            lastWorkoutDate: now.toISOString(),
            workoutHistory: newHistory.map(h => ({ date: h.data, minutes: h.duracao, calories: h.duracao * 5 }))
        };

        const updatedUser = authService.updateCurrentUser(updates);

        // 4. Check Achievements
        if (updatedUser) {
            userService.checkAchievements(updatedUser);
        }
    },

    checkAchievements: (user: UserProfile) => {
        const unlock = (id: string) => userService.unlockAchievement(id);
        const w = user.treinos_concluidos?.length || 0;
        const s = user.streak_atual || 0;

        if (w >= 1) unlock('first_workout');
        if (s >= 3) unlock('streak_3');
        if (s >= 7) unlock('7_days_streak');
        if (w >= 10) unlock('workspace_10');
        if (w >= 30) unlock('month_warrior');
    },

    unlockAchievement: (id: string) => {
        const user = authService.getCurrentUser();
        if (!user || user.conquistas?.includes(id)) return;

        const newConquistas = [...(user.conquistas || []), id];
        authService.updateCurrentUser({ conquistas: newConquistas, achievements: newConquistas });

        // Dispatch UI Event
        // Simple map for titles
        const TITLES: Record<string, string> = {
            'first_workout': 'Primer Entrenamiento',
            'streak_3': 'Calentamiento (3 días)',
            '7_days_streak': 'Semana Imparable',
            'workspace_10': '10 Entrenamientos',
            'month_warrior': 'Guerrero Mensual'
        };

        window.dispatchEvent(new CustomEvent('achievement_unlocked', {
            detail: {
                id: id,
                title: TITLES[id] || 'Logro Desbloqueado',
                description: '¡Has alcanzado un nuevo hito!',
                icon: 'emoji_events'
            }
        }));
    },

    setLevel: (level: 'Iniciante' | 'Intermediario' | 'Avancado') => {
        authService.updateCurrentUser({ nivel_selecionado: level });
        userService.initUserData(); // Recalculate days for new level
    },

    // ----------------------------------------------------------------
    // Profile Picture Helpers
    // ----------------------------------------------------------------
    uploadProfilePicture: async (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            // 1. Validate File
            if (!file.type.match('image.*')) {
                return reject(new Error('Solo se permiten imágenes.'));
            }
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                return reject(new Error('La imagen debe tener un máximo de 5MB.'));
            }

            // 2. Compress and Resize logic
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = (event) => {
                const img = new Image();
                img.src = event.target?.result as string;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');

                    // Resize to max 512x512
                    const MAX_SIZE = 512;
                    let width = img.width;
                    let height = img.height;

                    if (width > height) {
                        if (width > MAX_SIZE) {
                            height *= MAX_SIZE / width;
                            width = MAX_SIZE;
                        }
                    } else {
                        if (height > MAX_SIZE) {
                            width *= MAX_SIZE / height;
                            height = MAX_SIZE;
                        }
                    }

                    canvas.width = width;
                    canvas.height = height;

                    if (ctx) {
                        ctx.drawImage(img, 0, 0, width, height);
                        // Compress to JPEG with 70% quality
                        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
                        resolve(dataUrl);
                    } else {
                        reject(new Error('Canvas error'));
                    }
                };
            };
            reader.onerror = (error) => reject(error);
        });
    },

    // ----------------------------------------------------------------
    // Training Focus System
    // ----------------------------------------------------------------
    // ----------------------------------------------------------------
    // User Stats System (Unified)
    // ----------------------------------------------------------------
    getUserStats: (): import('../types').UserStats => {
        const user = authService.getCurrentUser();
        if (!user || !user.id) {
            return {
                completed_workouts: [],
                focus_progress: { core: 0, postura: 0, mobilidade: 0 },
                badges: { first_workout: false, seven_days: false, posture_master: false, core_active: false }
            };
        }

        const key = `fitness_user_stats_${user.id}`;
        const stored = localStorage.getItem(key);

        try {
            const stats: import('../types').UserStats = stored ? JSON.parse(stored) : {
                completed_workouts: [],
                focus_progress: { core: 0, postura: 0, mobilidade: 0 },
                badges: { first_workout: false, seven_days: false, posture_master: false, core_active: false }
            };

            // Sync with User Profile achievements
            if (user.conquistas) {
                user.conquistas.forEach(id => {
                    stats.badges[id] = true;
                });
            }

            return stats;
        } catch {
            return {
                completed_workouts: [],
                focus_progress: { core: 0, postura: 0, mobilidade: 0 },
                badges: { first_workout: false, seven_days: false, posture_master: false, core_active: false }
            };
        }
    },

    saveUserStats: (stats: import('../types').UserStats) => {
        const user = authService.getCurrentUser();
        if (!user || !user.id) return;
        localStorage.setItem(`fitness_user_stats_${user.id}`, JSON.stringify(stats));
        window.dispatchEvent(new CustomEvent('user_stats_updated'));
    },

    registerWorkoutCompletion: (
        dayNumber: number,
        duration: number,
        focus: 'core' | 'postura' | 'mobilidade',
        level: string
    ) => {
        const stats = userService.getUserStats();
        const today = new Date().toISOString().split('T')[0];

        // 1. Add to History
        const newWorkout: import('../types').CompletedWorkout = {
            day_number: dayNumber,
            date: today,
            duration: Math.round(duration), // Ensure integer
            focus: focus,
            level: level
        };

        // Check for duplicates (Same day, same level, same date)
        const existingIndex = stats.completed_workouts.findIndex(w =>
            w.day_number === dayNumber &&
            w.level === level &&
            w.date === today
        );

        if (existingIndex >= 0) {
            // Update existing entry (e.g. better duration)
            stats.completed_workouts[existingIndex] = newWorkout;
        } else {
            stats.completed_workouts.push(newWorkout);
        }

        // 2. Update Focus
        const increment = 5;
        stats.focus_progress[focus] = Math.min((stats.focus_progress[focus] || 0) + increment, 100);

        // 3. Update Badges
        // First Workout
        if (stats.completed_workouts.length >= 1) {
            stats.badges.first_workout = true;
        }

        // 7 Days (Unique dates)
        const uniqueDays = new Set(stats.completed_workouts.map(w => w.date)).size;
        if (uniqueDays >= 7) {
            stats.badges.seven_days = true;
        }

        // Posture Master
        if (stats.focus_progress.postura >= 80) {
            stats.badges.posture_master = true;
        }

        // Core Active
        if (stats.focus_progress.core >= 80) {
            stats.badges.core_active = true;
        }

        // Save
        userService.saveUserStats(stats);
    }
};
