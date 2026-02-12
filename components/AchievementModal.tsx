
import React, { useEffect, useState } from 'react';
import { audioService } from '../services/audioService';
import { Achievement } from '../types';

// Custom Event Type
declare global {
    interface WindowEventMap {
        'achievement_unlocked': CustomEvent<Achievement>;
    }
}

const AchievementModal: React.FC = () => {
    const [queue, setQueue] = useState<Achievement[]>([]);
    const [current, setCurrent] = useState<Achievement | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleUnlock = (e: CustomEvent<Achievement>) => {
            const achievement = e.detail;
            setQueue(prev => [...prev, achievement]);
        };

        window.addEventListener('achievement_unlocked', handleUnlock);
        return () => window.removeEventListener('achievement_unlocked', handleUnlock);
    }, []);

    useEffect(() => {
        // Process queue
        if (queue.length > 0 && !current) {
            const next = queue[0];
            setQueue(prev => prev.slice(1));
            triggerAchievement(next);
        }
    }, [queue, current]);

    const triggerAchievement = (achievement: Achievement) => {
        setCurrent(achievement);
        setIsVisible(true);

        // Feedback
        audioService.playWinSound();
        audioService.vibrate();

        // Auto-close logic (can be cancelled if user clicks continue)
        const timer = setTimeout(() => {
            //   close(); // Optional: Auto close? User requirement said "Modal closes automatically OR user touches".
            //   Let's leave it manual or auto closes after longer time?
            //   Requirement: "Após 3 segundos: O modal pode fechar automaticamente OU o usuário pode tocar em Continuar"
            close();
        }, 4000); // 4s to give time to read

        return () => clearTimeout(timer);
    };

    const close = () => {
        setIsVisible(false);
        setTimeout(() => {
            setCurrent(null); // Wait for fade out animation
        }, 300);
    };

    if (!current) return null;

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={close}
        >
            <div
                className={`relative mx-6 w-full max-w-sm bg-white dark:bg-[#1a2e23] rounded-[2.5rem] p-8 text-center shadow-2xl border-4 border-primary/20 transform transition-all duration-500 ease-out ${isVisible ? 'scale-100 translate-y-0' : 'scale-50 translate-y-10'}`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Particles/Confetti Effect (CSS only for simplicity or simple SVG) */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[2.5rem]">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-64 bg-primary/20 blur-[60px] rounded-full animate-pulse"></div>
                </div>

                {/* Icon Bounce */}
                <div className="relative mb-6">
                    <div className={`inline-flex items-center justify-center size-24 bg-gradient-to-tr from-primary to-purple-400 rounded-full shadow-[0_0_30px_rgba(184,130,255,0.6)] ${isVisible ? 'animate-[bounce_1s_infinite]' : ''}`}>
                        <span className="material-symbols-outlined text-5xl text-white">emoji_events</span>
                    </div>
                    {/* Sparkles */}
                    <span className="absolute -top-2 -right-2 text-2xl animate-ping">✨</span>
                    <span className="absolute bottom-0 -left-2 text-xl animate-ping delay-150">✨</span>
                </div>

                <h2 className="text-2xl font-black text-[#0d1b13] dark:text-white mb-2 leading-none uppercase tracking-tighter">
                    {current.title}
                </h2>

                <p className="text-gray-600 dark:text-gray-300 font-medium mb-6 leading-relaxed">
                    {current.description}
                </p>

                {/* Streak Logic Check - Mock for demonstration if ID contains 'streak' */}
                {current.id.includes('streak') && (
                    <div className="inline-block px-4 py-1.5 bg-orange-500/10 rounded-full border border-orange-500/20 mb-6">
                        <p className="text-orange-500 font-black text-xs uppercase flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">local_fire_department</span>
                            ¡Racha en llamas!
                        </p>
                    </div>
                )}

                <button
                    onClick={close}
                    className="w-full py-4 bg-primary rounded-2xl text-black font-black text-lg tracking-wide shadow-lg shadow-primary/30 active:scale-95 transition-transform"
                >
                    CONTINUAR
                </button>
            </div>
        </div>
    );
};

export default AchievementModal;
