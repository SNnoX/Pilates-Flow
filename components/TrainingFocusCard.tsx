import React, { useEffect, useState } from 'react';
import { TrainingFocus } from '../types';
import { userService } from '../services/userService';

interface TrainingFocusCardProps {
    userId?: string;
}

const TrainingFocusCard: React.FC<TrainingFocusCardProps> = ({ userId }) => {
    const [focus, setFocus] = useState<TrainingFocus>({
        core: 0,
        postura: 0,
        mobilidade: 0,
        total_sessions_completed: 0,
        last_updated: ''
    });

    const loadData = () => {
        const data = userService.getTrainingFocus();
        setFocus(data);
    };

    useEffect(() => {
        loadData();

        // Listen for updates
        const handleUpdate = () => loadData();
        window.addEventListener('training_focus_updated', handleUpdate);

        return () => {
            window.removeEventListener('training_focus_updated', handleUpdate);
        };
    }, [userId]); // Reload if user changes, though mostly handled by global event/service

    return (
        <div className="bg-white dark:bg-[#1a2e23] p-6 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-white/5 mb-6">
            <h3 className="text-sm font-black text-[#0d1b13] dark:text-white uppercase tracking-wider mb-6">Enfoque del Entrenamiento</h3>

            <div className="space-y-6">
                {/* Core */}
                <div>
                    <div className="flex justify-between mb-2">
                        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Core</span>
                        <span className="text-xs font-black text-[#0d1b13] dark:text-white">{focus.core}%</span>
                    </div>
                    <div className="h-3 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-[#b882ff] rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${focus.core}%` }}
                        ></div>
                    </div>
                </div>

                {/* Postura */}
                <div>
                    <div className="flex justify-between mb-2">
                        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Postura</span>
                        <span className="text-xs font-black text-[#0d1b13] dark:text-white">{focus.postura}%</span>
                    </div>
                    <div className="h-3 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-[#4c9a6c] rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${focus.postura}%` }}
                        ></div>
                    </div>
                </div>

                {/* Mobilidade */}
                <div>
                    <div className="flex justify-between mb-2">
                        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Movilidad</span>
                        <span className="text-xs font-black text-[#0d1b13] dark:text-white">{focus.mobilidade}%</span>
                    </div>
                    <div className="h-3 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-[#4cc9f0] rounded-full transition-all duration-1000 ease-out" // Blue/Cyan
                            style={{ width: `${focus.mobilidade}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrainingFocusCard;
