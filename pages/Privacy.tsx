
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Privacy: React.FC = () => {
  const navigate = useNavigate();
  const [toggles, setToggles] = useState({
    profilePublic: false,
    aiAnalysis: true,
    dataSharing: false
  });

  const toggle = (key: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-10">
      <div className="flex items-center px-4 py-6 justify-between sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <button onClick={() => navigate(-1)} className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center">Privacidad</h2>
        <div className="w-10"></div>
      </div>

      <main className="flex-1 px-6 pt-4 space-y-6">
        <div className="bg-white dark:bg-[#1a1622] rounded-[2rem] p-2 border border-gray-100 dark:border-white/5">
            {[
                { key: 'profilePublic', label: 'Perfil Público', desc: 'Permitir que otros usuarios vean tu progreso', icon: 'public' },
                { key: 'aiAnalysis', label: 'Análisis IA', desc: 'Usar datos para mejorar sugerencias', icon: 'smart_toy' },
                { key: 'dataSharing', label: 'Compartir Datos', desc: 'Ayudar a mejorar la app anónimamente', icon: 'share' }
            ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 border-b border-gray-50 dark:border-white/5 last:border-0">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="size-10 bg-gray-50 dark:bg-white/5 rounded-xl flex items-center justify-center text-gray-500">
                            <span className="material-symbols-outlined">{item.icon}</span>
                        </div>
                        <div>
                            <p className="text-[#0d1b13] dark:text-white font-bold text-sm">{item.label}</p>
                            <p className="text-[10px] text-gray-400 font-medium leading-tight">{item.desc}</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => toggle(item.key as any)}
                        className={`w-12 h-7 rounded-full transition-colors relative flex-shrink-0 ${toggles[item.key as keyof typeof toggles] ? 'bg-primary' : 'bg-gray-200 dark:bg-white/10'}`}
                    >
                        <div className={`absolute top-1 left-1 size-5 bg-white rounded-full transition-transform shadow-sm ${toggles[item.key as keyof typeof toggles] ? 'translate-x-5' : 'translate-x-0'}`}></div>
                    </button>
                </div>
            ))}
        </div>

        <div className="px-4">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Legal</h3>
            <div className="space-y-2">
                <button className="w-full text-left text-sm font-bold text-[#0d1b13] dark:text-white py-3 border-b border-gray-100 dark:border-white/5">Términos de Servicio</button>
                <button className="w-full text-left text-sm font-bold text-[#0d1b13] dark:text-white py-3 border-b border-gray-100 dark:border-white/5">Política de Privacidad</button>
            </div>
        </div>
      </main>
    </div>
  );
};

export default Privacy;
