
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Language: React.FC = () => {
  const navigate = useNavigate();
  const [selectedLang, setSelectedLang] = useState('es');

  const languages = [
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'pt', label: 'Português', flag: '🇧🇷' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
  ];

  return (
    <div className="flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-10">
      <div className="flex items-center px-4 py-6 justify-between sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <button onClick={() => navigate(-1)} className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center">Idioma</h2>
        <div className="w-10"></div>
      </div>

      <main className="flex-1 px-6 pt-4 space-y-3">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setSelectedLang(lang.code)}
            className={`w-full flex items-center justify-between p-5 rounded-[2rem] border transition-all active:scale-[0.98] ${
              selectedLang === lang.code 
              ? 'bg-primary text-white border-primary shadow-xl shadow-primary/20' 
              : 'bg-white dark:bg-[#1a1622] border-gray-100 dark:border-white/5 text-[#0d1b13] dark:text-white'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{lang.flag}</span>
              <span className="font-bold">{lang.label}</span>
            </div>
            {selectedLang === lang.code && (
              <div className="size-6 bg-white rounded-full text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-sm font-black">check</span>
              </div>
            )}
          </button>
        ))}
      </main>
    </div>
  );
};

export default Language;
