
import { storage, DB_KEYS } from './storage';
import { authService } from './authService';

export interface Notification {
    id: string;
    title: string;
    message: string;
    date: string;
    read: boolean;
    type: 'info' | 'success' | 'warning';
    actionUrl?: string;
}

const NOTIFICATIONS_KEY = DB_KEYS.NOTIFICATIONS;

export const notificationService = {
    getAll: (): Notification[] => {
        const user = authService.getCurrentUser();
        if (!user || !user.id) return [];
        const key = storage.getUserScopedKey(NOTIFICATIONS_KEY, user.id);
        return storage.get<Notification[]>(key) || [];
    },

    getUnreadCount: (): number => {
        const notifications = notificationService.getAll();
        return notifications.filter(n => !n.read).length;
    },

    markAsRead: (id: string) => {
        const user = authService.getCurrentUser();
        if (!user || !user.id) return;

        const notifications = notificationService.getAll();
        const updated = notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        );

        const key = storage.getUserScopedKey(NOTIFICATIONS_KEY, user.id);
        storage.set(key, updated);
    },

    markAllAsRead: () => {
        const user = authService.getCurrentUser();
        if (!user || !user.id) return;

        const notifications = notificationService.getAll();
        const updated = notifications.map(n => ({ ...n, read: true }));

        const key = storage.getUserScopedKey(NOTIFICATIONS_KEY, user.id);
        storage.set(key, updated);
    },

    add: (notification: Omit<Notification, 'id' | 'date' | 'read'>) => {
        const user = authService.getCurrentUser();
        if (!user || !user.id) return;

        const notifications = notificationService.getAll();
        const newNotification: Notification = {
            ...notification,
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            read: false
        };

        const key = storage.getUserScopedKey(NOTIFICATIONS_KEY, user.id);
        storage.set(key, [newNotification, ...notifications]);
    },

    // Seed method for demo purposes
    seedDefaults: () => {
        if (notificationService.getAll().length === 0) {
            notificationService.add({
                title: '¡Bienvenido a Pilates Flow!',
                message: 'Comienza tu jornada hoy completando tu primer entrenamiento.',
                type: 'info',
                actionUrl: '/plan'
            });
        }
    }
};
