import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const AICoach: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-32">
      {/* Header */}
      <div className="flex items-center px-4 py-6 justify-between sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
        >
          <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center">Coach IA</h2>
        <div className="w-10"></div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="size-32 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mb-8 relative">
          <span className="material-symbols-outlined text-6xl text-primary animate-pulse">smart_toy</span>
          <div className="absolute top-0 right-0 size-8 bg-[#0d1b13] dark:bg-white rounded-full flex items-center justify-center shadow-lg animate-bounce">
            <span className="material-symbols-outlined text-base text-white dark:text-[#0d1b13]">construction</span>
          </div>
        </div>

        <h1 className="text-3xl font-black text-[#0d1b13] dark:text-white mb-4 tracking-tight">Próximamente</h1>

        <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed max-w-xs mb-8">
          Estamos entrenando a nuestra Inteligencia Artificial para ser la mejor entrenadora de Pilates del mundo. ¡Pronto estará lista para ayudarte!
        </p>

        <div className="w-full max-w-xs bg-gray-100 dark:bg-white/5 rounded-2xl p-4 flex items-center gap-4">
          <div className="flex-1 h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[80%] rounded-full animate-pulse"></div>
          </div>
          <span className="text-xs font-bold text-primary">80%</span>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default AICoach;
