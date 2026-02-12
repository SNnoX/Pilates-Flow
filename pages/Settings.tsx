
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') || localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);

    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-10">
      {/* Header */}
      <div className="flex items-center px-4 py-6 justify-between sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <button
          onClick={() => navigate('/profile')}
          className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
        >
          <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center">Configuración</h2>
        <div className="w-10"></div>
      </div>

      <main className="flex-1 px-6 pt-2 space-y-8">

        {/* Section: App Settings */}
        <section>
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 px-2">Aplicación</h3>
          <div className="bg-white dark:bg-[#1a1622] rounded-[2rem] p-2 border border-gray-100 dark:border-white/5 overflow-hidden shadow-sm">

            {/* Notifications Toggle */}
            <div className="flex items-center justify-between p-4 border-b border-gray-50 dark:border-white/5 last:border-0">
              <div className="flex items-center gap-4">
                <div className="size-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined">notifications</span>
                </div>
                <span className="text-[#0d1b13] dark:text-white font-bold text-sm">Notificaciones</span>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-7 rounded-full transition-colors relative ${notifications ? 'bg-primary' : 'bg-gray-200 dark:bg-white/10'}`}
              >
                <div className={`absolute top-1 left-1 size-5 bg-white rounded-full transition-transform shadow-sm ${notifications ? 'translate-x-5' : 'translate-x-0'}`}></div>
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="size-10 bg-indigo-500/10 text-indigo-500 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined">dark_mode</span>
                </div>
                <span className="text-[#0d1b13] dark:text-white font-bold text-sm">Modo Oscuro</span>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`w-12 h-7 rounded-full transition-colors relative ${darkMode ? 'bg-indigo-500' : 'bg-gray-200 dark:bg-white/10'}`}
              >
                <div className={`absolute top-1 left-1 size-5 bg-white rounded-full transition-transform shadow-sm ${darkMode ? 'translate-x-5' : 'translate-x-0'}`}></div>
              </button>
            </div>
          </div>
        </section>

        {/* Section: Account */}
        <section>
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 px-2">Cuenta</h3>
          <div className="bg-white dark:bg-[#1a1622] rounded-[2rem] p-2 border border-gray-100 dark:border-white/5 overflow-hidden shadow-sm">

            {[
              { label: 'Editar Perfil', icon: 'person', color: 'text-blue-500', bg: 'bg-blue-500/10', path: '/settings/edit-profile' },
              { label: 'Privacidad', icon: 'lock', color: 'text-teal-500', bg: 'bg-teal-500/10', path: '/settings/privacy' },
              { label: 'Ayuda & Soporte', icon: 'help', color: 'text-pink-500', bg: 'bg-pink-500/10', path: '/settings/help' }
            ].map((item, i) => (
              <button
                key={i}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center justify-between p-4 border-b border-gray-50 dark:border-white/5 last:border-0 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors active:scale-[0.98]"
              >
                <div className="flex items-center gap-4">
                  <div className={`size-10 ${item.bg} ${item.color} rounded-xl flex items-center justify-center`}>
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <span className="text-[#0d1b13] dark:text-white font-bold text-sm">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">

                  <span className="material-symbols-outlined text-gray-300 text-lg">chevron_right</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Section: Danger Zone */}
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-red-50 hover:bg-red-100 dark:bg-red-900/10 dark:hover:bg-red-900/20 p-4 rounded-[2rem] flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-red-500">delete</span>
          <span className="text-red-500 font-black text-sm">Cerrar Sesión</span>
        </button>

        <div className="text-center pb-8">
          <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">Pilates Casa v1.0.0</p>
        </div>

      </main>
    </div>
  );
};

export default Settings;
