
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { notificationService, Notification } from '../services/notificationService';
import BottomNav from '../components/BottomNav';

const Notifications: React.FC = () => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        // Seed defaults if empty for demo
        notificationService.seedDefaults();
        loadNotifications();
    }, []);

    const loadNotifications = () => {
        setNotifications(notificationService.getAll());
    };

    const handleMarkAllRead = () => {
        notificationService.markAllAsRead();
        loadNotifications();
    };

    const handleNotificationClick = (n: Notification) => {
        if (!n.read) {
            notificationService.markAsRead(n.id);
            loadNotifications();
        }
        if (n.actionUrl) {
            navigate(n.actionUrl);
        }
    };

    return (
        <div className="flex h-full min-h-screen w-full flex-col bg-white dark:bg-background-dark pb-32">
            {/* Header */}
            <div className="flex items-center px-4 py-6 justify-between sticky top-0 z-10 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
                <button
                    onClick={() => navigate(-1)}
                    className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                >
                    <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
                </button>
                <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center">Notificaciones</h2>
                <button
                    onClick={handleMarkAllRead}
                    className="flex size-10 items-center justify-center text-[#0d1b13] dark:text-white rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                    title="Marcar todas como leídas"
                >
                    <span className="material-symbols-outlined !text-xl">done_all</span>
                </button>
            </div>

            <main className="px-4 flex-1">
                {notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
                        <div className="size-24 bg-gray-50 dark:bg-white/5 rounded-full flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-4xl text-gray-300">notifications_off</span>
                        </div>
                        <p className="text-gray-400 font-medium">No tienes notificaciones nuevas</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {notifications.map((n) => (
                            <button
                                key={n.id}
                                onClick={() => handleNotificationClick(n)}
                                className={`w-full text-left p-5 rounded-[1.5rem] border transition-all duration-300 active:scale-[0.98] ${n.read
                                    ? 'bg-white dark:bg-transparent border-gray-100 dark:border-white/5 opacity-70'
                                    : 'bg-[#fcfaff] dark:bg-[#1a1622] border-primary/20 shadow-lg shadow-primary/5'
                                    }`}
                            >
                                <div className="flex gap-4">
                                    <div className={`mt-1 size-2 rounded-full shrink-0 ${n.read ? 'bg-transparent' : 'bg-primary'
                                        }`}></div>

                                    <div className="flex-1 space-y-1">
                                        <div className="flex justify-between items-start">
                                            <h4 className={`text-sm font-black ${n.read ? 'text-gray-600 dark:text-gray-400' : 'text-[#0d1b13] dark:text-white'
                                                }`}>
                                                {n.title}
                                            </h4>
                                            <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap ml-2">
                                                {new Date(n.date).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className={`text-xs leading-relaxed ${n.read ? 'text-gray-400' : 'text-gray-600 dark:text-gray-300'
                                            }`}>
                                            {n.message}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </main>

            <BottomNav />
        </div>
    );
};

export default Notifications;
