import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { authService } from '../services/authService';

interface UserContextType {
    user: UserProfile | null;
    refreshUser: () => void;
    updateUser: (updates: Partial<UserProfile>) => void;
    isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const refreshUser = () => {
        const currentUser = authService.getCurrentUser();
        setUser(currentUser);
        setIsLoading(false);
    };

    const updateUser = (updates: Partial<UserProfile>) => {
        const updated = authService.updateCurrentUser(updates);
        if (updated) {
            setUser(updated);
        }
    };

    // Initial load
    useEffect(() => {
        refreshUser();

        // Listen for storage events (if multiple tabs) or custom events
        const handleStorageChange = () => refreshUser();
        window.addEventListener('storage', handleStorageChange);

        // Listen for custom achievement unlocks or other local updates
        window.addEventListener('achievement_unlocked', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('achievement_unlocked', handleStorageChange);
        };
    }, []);

    return (
        <UserContext.Provider value={{ user, refreshUser, updateUser, isLoading }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
