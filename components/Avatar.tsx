import React from 'react';
import { useUser } from '../contexts/UserContext';

interface AvatarProps {
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    className?: string;
    onClick?: () => void;
}

const Avatar: React.FC<AvatarProps> = ({ size = 'md', className = '', onClick }) => {
    const { user } = useUser();

    const sizeClasses = {
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-16 h-16 text-xl',
        xl: 'w-24 h-24 text-3xl',
        '2xl': 'w-32 h-32 text-4xl'
    };

    const hasPhoto = !!user?.photo_url;
    const initials = user?.name
        ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
        : '?';

    return (
        <div
            className={`
        relative rounded-full overflow-hidden flex items-center justify-center 
        ${sizeClasses[size]} 
        ${hasPhoto ? 'bg-gray-200' : 'bg-purple-100 text-purple-600 font-bold'}
        border-2 border-white shadow-sm
        ${onClick ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''}
        ${className}
      `}
            onClick={onClick}
        >
            {hasPhoto ? (
                <img
                    src={user.photo_url}
                    alt={user.name}
                    className="w-full h-full object-cover"
                />
            ) : (
                <span>{initials}</span>
            )}
        </div>
    );
};

export default Avatar;
