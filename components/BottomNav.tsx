
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Inicio', icon: 'home', path: '/dashboard' },
    { label: 'Coach IA', icon: 'smart_toy', path: '/ai-coach' },
    { label: 'Planes', icon: 'calendar_today', path: '/plan' },
    { label: 'Estadísticas', icon: 'bar_chart', path: '/statistics' },
    { label: 'Perfil', icon: 'person', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 dark:bg-background-dark/95 backdrop-blur-md border-t border-gray-100 dark:border-white/5 flex justify-around items-center h-[80px] pb-4 px-1 z-50">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center justify-center w-full gap-1 transition-all duration-300 active:scale-90 group"
          >
            <div className={`relative flex items-center justify-center transition-all duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}>
              {isActive && <div className="absolute -inset-2 bg-primary/10 rounded-full blur-sm animate-pulse"></div>}
              <span
                className={`material-symbols-outlined !text-[24px] transition-all duration-300 ${isActive ? 'text-primary fill-1' : 'text-[#64748b] dark:text-gray-500'
                  }`}
              >
                {item.icon}
              </span>
            </div>
            <span
              className={`text-[9px] font-bold tracking-tight transition-colors whitespace-nowrap ${isActive ? 'text-primary' : 'text-[#94a3b8] dark:text-gray-600'
                }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
