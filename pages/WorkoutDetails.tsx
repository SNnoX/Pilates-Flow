import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { userService } from '../services/userService';
import { exerciseService } from '../services/exerciseService';
import { WorkoutDetail } from '../types';

const WorkoutDetails: React.FC = () => {
    const navigate = useNavigate();
    const { day } = useParams<{ day: string }>();
    const [workout, setWorkout] = useState<WorkoutDetail | null>(null);
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const status = userService.getJourneyStatus();
        if (day && status) {
            const dayNum = parseInt(day);
            const generated = exerciseService.generateWorkout(dayNum, status.level as any);
            setWorkout(generated);
        }
    }, [day]);

    if (!workout) return <div className="p-10 text-center dark:text-white">Carregando treino...</div>;

    // Helper to get day data
    const dayNum = parseInt(day || '1');
    const dayIndex = (dayNum - 1) % 7;
    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const currentDayName = daysOfWeek[dayIndex];

    const motivationTexts = [
        "Comienza la semana liberando el cuerpo, estirando la columna y despertando tu energía.", // Mon
        "Hoy es día de ganar fuerza y confianza. Cada movimiento te hace más poderosa.",   // Tue
        "Mitad de semana, hora de realinear postura, enfoque y respiración.",                  // Wed
        "Muévete para soltar tensiones acumuladas y renovar tu disposición.",            // Thu
        "Finaliza la semana sintiéndote ligera, estirada y orgullosa de tu progreso.",       // Fri
        "Entrenamiento suave para cuidar el cuerpo y mantener el ritmo sin sobrecargar.",            // Sat
        "Un momento de autocuidado para relajar, estirar y prepararte para la nueva semana." // Sun
    ];
    const motivationText = motivationTexts[dayIndex];

    const instructorName = workout.instructor || "Sarah Miller";
    const workoutDuration = workout.total_duration_min;

    return (
        <div className="flex h-screen w-full flex-col bg-gray-50 dark:bg-background-dark overflow-hidden relative">

            {/* Top Hero Image */}
            <div className="relative h-[45vh] w-full shrink-0">
                <img
                    src={workout.image || exerciseService.getExerciseImage(workout.exercises[0]?.category)}
                    className="w-full h-full object-cover"
                    alt="Workout Cover"
                />
                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-transparent to-black/30 dark:from-background-dark"></div>

                {/* Top Buttons */}
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
                    <button
                        onClick={() => navigate('/plan')}
                        className="size-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white active:scale-90 transition-transform hover:bg-white/30"
                    >
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>

                    <div className="flex gap-3">
                        <button
                            onClick={() => setIsFavorite(!isFavorite)}
                            className="size-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white active:scale-90 transition-transform hover:bg-white/30"
                        >
                            <span className={`material-symbols-outlined ${isFavorite ? 'filled text-red-500' : ''}`}>favorite</span>
                        </button>
                        <button
                            className="size-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white active:scale-90 transition-transform hover:bg-white/30"
                        >
                            <span className="material-symbols-outlined">share</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content Card - Overlapping Hero */}
            <div className="flex-1 -mt-10 bg-gray-50 dark:bg-background-dark rounded-t-[2.5rem] relative z-10 px-6 py-8 overflow-y-auto pb-32">

                {/* Small Day Label */}
                <p className="text-xs font-black text-primary uppercase tracking-widest mb-1">
                    Día {dayNum} de 30
                </p>

                {/* Main Title */}
                <h1 className="text-2xl font-black text-[#0d1b13] dark:text-white leading-tight mb-4">
                    Día {dayNum} – Entrenamiento
                </h1>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                    <div className="px-3 py-1.5 bg-gray-200 dark:bg-white/10 rounded-full flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm text-gray-600 dark:text-gray-300">timer</span>
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-200">{workoutDuration} min</span>
                    </div>
                    <div className="px-3 py-1.5 bg-gray-200 dark:bg-white/10 rounded-full flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm text-gray-600 dark:text-gray-300">signal_cellular_alt</span>
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-200">{workout.level}</span>
                    </div>
                    <div className="px-3 py-1.5 bg-gray-200 dark:bg-white/10 rounded-full flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm text-gray-600 dark:text-gray-300">fitness_center</span>
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-200">Mat Only</span>
                    </div>
                </div>

                {/* Motivational Text */}
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
                    {motivationText}
                </p>

                {/* Class Content Section */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-black text-[#0d1b13] dark:text-white">Contenido de la Clase</h3>
                        <span className="text-xs font-bold text-gray-400">1 Actividad</span>
                    </div>

                    <div
                        onClick={() => navigate(`/workout-player/${day}`)}
                        className="bg-white dark:bg-[#1a1622] p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 flex items-center gap-4 cursor-pointer hover:border-primary/50 transition-all active:scale-[0.98] group relative overflow-hidden"
                    >
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary h-full"></div>

                        <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                            <span className="material-symbols-outlined filled">play_arrow</span>
                        </div>

                        <div>
                            <h4 className="font-bold text-[#0d1b13] dark:text-white text-sm">
                                {workout.title.replace(/Dia \d+ - /, '') || 'Pilates Flow'}
                            </h4>
                            <p className="text-xs text-gray-400 font-medium">Entrenamiento Completo • {workoutDuration} min</p>
                        </div>
                    </div>
                </div>

                {/* Instructor Section */}
                <div className="mb-4">
                    <h3 className="text-base font-black text-[#0d1b13] dark:text-white mb-4">Instructora</h3>
                    <div className="flex items-center gap-4 bg-white dark:bg-[#1a1622] p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5">
                        <img
                            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80"
                            alt={instructorName}
                            className="size-12 rounded-full object-cover border-2 border-white dark:border-gray-700 shadow-sm"
                        />
                        <div className="flex-1">
                            <h4 className="font-bold text-[#0d1b13] dark:text-white text-sm">{instructorName}</h4>
                            <p className="text-xs text-gray-400 font-medium">Lead Pilates Instructor • 12 Años Exp.</p>
                        </div>
                        <button className="size-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-500 dark:text-white">
                            <span className="material-symbols-outlined text-lg">chevron_right</span>
                        </button>
                    </div>
                </div>

            </div>

            {/* Fixed Footer Button */}
            <div className="absolute bottom-0 left-0 w-full p-6 pt-0 bg-gradient-to-t from-gray-50 via-gray-50/90 to-transparent dark:from-background-dark dark:via-background-dark/90 z-20">
                <button
                    onClick={() => navigate(`/workout-player/${day}`)}
                    className="w-full py-5 bg-primary rounded-[2rem] text-white font-black text-lg tracking-wide shadow-xl shadow-primary/30 flex items-center justify-center gap-2 active:scale-95 transition-transform hover:brightness-110"
                >
                    <span className="material-symbols-outlined filled text-2xl">play_circle</span>
                    INICIAR CLASE
                </button>
            </div>

        </div>
    );
};

export default WorkoutDetails;
