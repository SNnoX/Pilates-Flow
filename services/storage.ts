
export const storage = {
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      console.error('Error reading from localStorage', e);
      return null;
    }
  },

  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('Error writing to localStorage', e);
    }
  },

  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('Error removing from localStorage', e);
    }
  },

  getUserScopedKey: (key: string, userId: string): string => {
    return `${key}_${userId}`;
  }
};

export const DB_KEYS = {
  USERS: 'db_users',
  SESSION: 'db_session',
  TRAINING_PLANS: 'db_training_plans',
  NOTIFICATIONS: 'db_notifications'
};
