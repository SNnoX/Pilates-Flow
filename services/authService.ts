
import { storage, DB_KEYS } from './storage';
import { UserProfile } from '../types';

export const HARDCODED_PASSWORD = '8473';

export const authService = {
    login: (email: string, password: string): { success: boolean; message?: string; user?: UserProfile } => {
        if (password !== HARDCODED_PASSWORD) {
            return { success: false, message: 'Contraseña incorrecta' };
        }

        const users = storage.get<UserProfile[]>(DB_KEYS.USERS) || [];
        const user = users.find(u => u.email === email);

        if (!user) {
            return { success: false, message: 'Usuario no encontrado' };
        }

        // Create session
        storage.set(DB_KEYS.SESSION, user);
        return { success: true, user };
    },

    register: (data: Partial<UserProfile> & { email: string }): { success: boolean; message?: string; user?: UserProfile } => {
        const users = storage.get<UserProfile[]>(DB_KEYS.USERS) || [];

        if (users.find(u => u.email === data.email)) {
            return { success: false, message: 'Email ya registrado' };
        }

        const newUser: UserProfile = {
            id: crypto.randomUUID(),
            name: data.name || 'Usuario',
            email: data.email,
            goal: data.goal || 'postura',
            wearableConnected: false,

            // App User Data Defaults
            nivel_selecionado: 'Iniciante',
            dia_atual: { Iniciante: 1, Intermediario: 1, Avancado: 1 },
            data_inicio: { Iniciante: null, Intermediario: null, Avancado: null },
            treinos_concluidos: [],
            tempo_total_treinado_min: 0,
            streak_atual: 0,
            maior_streak: 0,
            ultima_data_treino: null,
            conquistas: [],

            // Legacy Sync
            progress: 0,
            workoutsDone: 0,
            totalMinutes: 0,
            achievements: [],

            ...data
        };

        users.push(newUser);
        storage.set(DB_KEYS.USERS, users);

        // Auto login after register
        storage.set(DB_KEYS.SESSION, newUser);

        return { success: true, user: newUser };
    },

    logout: () => {
        storage.remove(DB_KEYS.SESSION);
    },

    getCurrentUser: (): UserProfile | null => {
        return storage.get<UserProfile>(DB_KEYS.SESSION);
    },

    updateCurrentUser: (updates: Partial<UserProfile>): UserProfile | null => {
        const currentUser = storage.get<UserProfile>(DB_KEYS.SESSION);
        if (!currentUser || !currentUser.email) return null;

        const updatedUser = { ...currentUser, ...updates };

        // Update session
        storage.set(DB_KEYS.SESSION, updatedUser);

        // Update DB
        const users = storage.get<UserProfile[]>(DB_KEYS.USERS) || [];
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        if (userIndex >= 0) {
            users[userIndex] = updatedUser;
            storage.set(DB_KEYS.USERS, users);
        }

        return updatedUser;
    }
};
