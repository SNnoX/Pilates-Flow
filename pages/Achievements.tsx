import React from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../services/userService';
import { useUser } from '../contexts/UserContext';
import { UserStats } from '../types';

const Achievements: React.FC = () => {
    const navigate = useNavigate();
    const { user, isLoading } = useUser();
    const [stats, setStats] = React.useState<UserStats | null>(null);

    React.useEffect(() => {
        if (user) {
            setStats(userService.getUserStats());
        }
    }, [user]);

    if (isLoading) {
        return <div className="flex h-screen w-full items-center justify-center bg-[#f8f9fa] dark:bg-background-dark"><span className="text-green-600 font-bold">Cargando...</span></div>;
    }

    if (!user || !stats) {
        return <div className="flex h-screen w-full items-center justify-center bg-[#f8f9fa] dark:bg-background-dark"><span className="text-red-500 font-bold">Usuario no encontrado</span></div>;
    }

    // Achievement Definitions
    const allBadges = [
        // Implemented Badges
        { id: 'first_workout', label: 'Primer Entrenamiento', icon: 'emoji_events', bg: 'bg-orange-400', target: 1, type: 'count' },
        { id: 'seven_days', label: '7 Días Seguidos', icon: 'date_range', bg: 'bg-blue-500', target: 7, type: 'streak' },
        { id: 'posture_master', label: 'Maestro de la Postura', icon: 'accessibility_new', bg: 'bg-green-500', target: 80, type: 'focus_postura' },
        { id: 'core_active', label: 'Core de Acero', icon: 'fitness_center', bg: 'bg-purple-500', target: 80, type: 'focus_core' },
        { id: 'workspace_10', label: '10 Entrenamientos', icon: 'fitness_center', bg: 'bg-green-500', target: 10, type: 'count' },

        // Placeholders / Future Badges
        { id: 'month_warrior', label: 'Guerrero Mensal', icon: 'calendar_month', bg: 'bg-gray-300', target: 30, type: 'count' },
        { id: 'streak_30', label: '30 Días Seguidos', icon: 'local_fire_department', bg: 'bg-gray-300', target: 30, type: 'streak' },
        { id: 'mobility_master', label: 'Flexible', icon: 'self_improvement', bg: 'bg-sky-400', target: 80, type: 'focus_mobilidade' },
        { id: '100_workouts', label: '100 Entrenamientos', icon: 'military_tech', bg: 'bg-yellow-500', target: 100, type: 'count' },
    ];

    // Helper to calculate progress
    const getProgress = (badge: any) => {
        const isUnlocked = stats.badges[badge.id as keyof typeof stats.badges] || false;
        if (isUnlocked) return { current: badge.target, percent: 100 };

        let current = 0;
        if (badge.type === 'count') current = stats.completed_workouts.length;
        if (badge.type === 'streak') current = user.streak_atual || 0;
        if (badge.type === 'focus_postura') current = stats.focus_progress.postura || 0;
        if (badge.type === 'focus_core') current = stats.focus_progress.core || 0;
        if (badge.type === 'focus_mobilidade') current = stats.focus_progress.mobilidade || 0;

        const percent = Math.min((current / badge.target) * 100, 100);
        return { current, percent };
    };

    const recentBadges = allBadges.filter(b => stats.badges[b.id as keyof typeof stats.badges]).slice(-4);
    const displayRecents = recentBadges.length > 0 ? recentBadges : allBadges.slice(0, 3);
    const collection = allBadges;

    return (
        <div className="flex h-full min-h-screen w-full flex-col bg-[#f8f9fa] dark:bg-background-dark pb-10">
            {/* Header */}
            <div className="flex items-center px-4 py-6 sticky top-0 z-10 bg-[#f8f9fa]/80 dark:bg-background-dark/80 backdrop-blur-md">
                <button
                    onClick={() => navigate(-1)}
                    className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-white/5 transition-colors"
                >
                    <span className="material-symbols-outlined !text-2xl">arrow_back_ios_new</span>
                </button>
                <h2 className="text-[#0d1b13] dark:text-white text-xl font-black flex-1 text-center mr-10">Logros</h2>
            </div>

            <main className="flex-1 px-6 space-y-8">

                {/* Profile / Level Header */}
                <div className="flex flex-col items-center pt-2">
                    <div className="relative mb-5">
                        {/* Progress Ring Background */}
                        <div className="size-36 rounded-full bg-green-100 flex items-center justify-center relative">
                            <div className="absolute inset-2 bg-white rounded-full"></div>
                            {/* Avatar */}
                            <div
                                className="absolute inset-4 rounded-full bg-gray-200 overflow-hidden border-4 border-white shadow-inner flex items-center justify-center"
                                style={user.photo_url ? {
                                    backgroundImage: `url("${user.photo_url}")`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                } : {}}
                            >
                                {!user.photo_url && (
                                    <span className="text-4xl font-bold text-gray-400">
                                        {user.name.charAt(0).toUpperCase()}
                                    </span>
                                )}
                            </div>
                            {/* Level Badge */}
                            <div className="absolute -bottom-1 -right-1 size-10 bg-green-400 rounded-full border-4 border-white flex items-center justify-center text-white shadow-lg">
                                <span className="material-symbols-outlined text-xl">verified</span>
                            </div>
                        </div>
                    </div>

                    <h1 className="text-xl font-black text-[#0d1b13] dark:text-white text-center leading-tight">
                        Nivel {user.currentLevel || 1} - Practicante Constante
                    </h1>
                    <p className="text-green-600 font-bold text-sm mt-1">
                        {(user.currentExperience || 0).toLocaleString()} Puntos de Energía
                    </p>
                    <div className="flex gap-4 mt-4 text-center">
                        <div>
                            <span className="block text-lg font-black">{stats.completed_workouts.length}</span>
                            <span className="text-[10px] uppercase font-bold text-gray-400">Entrenamientos</span>
                        </div>
                        <div>
                            <span className="block text-lg font-black">{user.streak_atual || 0}</span>
                            <span className="text-[10px] uppercase font-bold text-gray-400">Días Seguidos</span>
                        </div>
                    </div>
                </div>

                {/* Recent Medals */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-black text-[#0d1b13] dark:text-white">Recientes</h3>
                    </div>

                    <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar -mx-6 px-6">
                        {displayRecents.map((badge, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-2 min-w-[100px]">
                                <div className={`size-20 rounded-full flex items-center justify-center relative bg-white dark:bg-[#1a1622] text-white shadow-[0_0_15px_rgba(76,175,80,0.4)]`}>
                                    <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${badge.bg} opacity-20 animate-pulse`}></div>
                                    <div className={`relative z-10 size-16 rounded-full flex items-center justify-center bg-gradient-to-br ${badge.bg}`}>
                                        <span className="material-symbols-outlined text-3xl drop-shadow-md">{badge.icon}</span>
                                    </div>
                                    <div className="absolute -bottom-2 bg-green-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full shadow-sm tracking-wide uppercase border-2 border-white dark:border-[#1a1622]">
                                        COMPLETADO
                                    </div>
                                </div>
                                <span className="text-[10px] font-black text-center leading-tight text-[#0d1b13] dark:text-white max-w-[80px] scale-105">{badge.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Collection Grid */}
                <div className="space-y-6">
                    <h3 className="text-lg font-black text-[#0d1b13] dark:text-white">Tu Colección</h3>

                    <div className="grid grid-cols-3 gap-y-8 gap-x-2">
                        {collection.map((badge) => {
                            const { current, percent } = getProgress(badge);
                            const isUnlocked = percent >= 100;

                            return (
                                <div key={badge.id} className="flex flex-col items-center text-center">
                                    <div className={`size-24 rounded-full flex items-center justify-center mb-3 shadow-lg transition-transform hover:scale-105 relative ${isUnlocked
                                        ? `bg-white dark:bg-[#1a1622] text-white shadow-[0_0_20px_rgba(76,175,80,0.4)]`
                                        : 'bg-gray-200 dark:bg-white/10 text-white'
                                        }`}>
                                        {isUnlocked && (
                                            <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${badge.bg} opacity-20 animate-pulse`}></div>
                                        )}
                                        <div className={`relative z-10 size-20 rounded-full flex items-center justify-center ${isUnlocked ? `bg-gradient-to-br ${badge.bg}` : 'bg-transparent'}`}>
                                            <span className="material-symbols-outlined text-3xl drop-shadow-md">{badge.icon}</span>
                                        </div>
                                        {isUnlocked && (
                                            <div className="absolute -bottom-2 bg-green-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-sm tracking-wide uppercase border-2 border-white dark:border-[#1a1622]">
                                                COMPLETADO
                                            </div>
                                        )}
                                    </div>

                                    <span className={`text-xs font-black mb-1 line-clamp-1 ${isUnlocked ? 'text-[#0d1b13] dark:text-white scale-105' : 'text-gray-400'}`}>{badge.label}</span>

                                    {isUnlocked ? (
                                        <span className="text-[9px] text-green-600 font-bold uppercase tracking-wide opacity-0">Completado</span> // Hidden spacer to keep alignment if needed, or remove
                                    ) : (
                                        <div className="w-full max-w-[80px] space-y-1">
                                            <div className="h-1.5 w-full bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                                                <div className="h-full bg-green-400 rounded-full" style={{ width: `${percent}%` }}></div>
                                            </div>
                                            <span className="text-[9px] text-gray-400 font-medium block">
                                                {Math.round(current)}/{badge.target}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

            </main>
        </div>
    );
};

export default Achievements;
