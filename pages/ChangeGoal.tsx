
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { Goal } from '../types';

const ChangeGoal: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useUser();
  const [selectedGoal, setSelectedGoal] = useState<Goal>(user?.goal || 'postura');
  const [isSaving, setIsSaving] = useState(false);

  if (!user) return null;

  const goals = [
    {
      id: 'bajar_peso',
      label: 'Bajar de Peso',
      desc: 'Quema calorías',
      emoji: '🔥',
      img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80'
    },
    {
      id: 'tonificar',
      label: 'Tonificar',
      desc: 'Define músculos',
      emoji: '💪',
      img: 'https://images.unsplash.com/photo-1518611012118-29a8d63ee062?auto=format&fit=crop&q=80'
    },
    {
      id: 'postura',
      label: 'Mejorar Postura',
      desc: 'Alineación suave',
      emoji: '🧘‍♀️',
      img: 'https://images.unsplash.com/photo-1588286840104-4bd6d83bcea8?auto=format&fit=crop&q=80'
    },
    {
      id: 'alivio_dolor',
      label: 'Alivio de Dolor',
      desc: 'Rehabilitación',
      emoji: '🌿',
      img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80'
    }
  ];

  const handleSave = () => {
    setIsSaving(true);
    // Simula um pequeno delay para feedback visual
    setTimeout(() => {
      updateUser({ goal: selectedGoal });
      navigate('/profile');
    }, 800);
  };

  return (
    <div className="flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-32">
      {/* Header */}
      <div className="flex items-center px-4 py-6 justify-between sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <button
          onClick={() => navigate(-1)}
          className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
        >
          <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center">Cambiar Objetivo</h2>
        <div className="w-10"></div>
      </div>

      <main className="flex-1 px-6 pt-2">
        <div className="mb-8 text-center space-y-2">
          <h1 className="text-3xl font-black text-[#0d1b13] dark:text-white tracking-tight">Tu meta principal</h1>
          <p className="text-gray-400 text-sm font-medium">Esto adaptará tu plan de entrenamiento.</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {goals.map((g) => {
            const isSelected = selectedGoal === g.id;
            return (
              <button
                key={g.id}
                onClick={() => setSelectedGoal(g.id as Goal)}
                className={`relative h-28 w-full rounded-[2rem] overflow-hidden transition-all duration-300 group ${isSelected
                  ? 'ring-4 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-[#0d1b13] scale-[1.02] shadow-xl z-10'
                  : 'hover:scale-[1.01] hover:shadow-lg opacity-90'
                  }`}
              >
                <img
                  src={g.img}
                  className={`absolute inset-0 size-full object-cover transition-transform duration-700 ${isSelected ? 'scale-110' : 'group-hover:scale-110'
                    }`}
                  alt=""
                />

                <div className={`absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent transition-opacity ${isSelected ? 'opacity-90' : 'opacity-70 group-hover:opacity-80'
                  }`}></div>

                <div className="absolute inset-0 flex items-center justify-between px-8 z-10">
                  <div className="flex items-center gap-5">
                    <div className={`size-12 rounded-full flex items-center justify-center text-2xl backdrop-blur-md transition-colors ${isSelected ? 'bg-primary text-white' : 'bg-white/20 text-white'
                      }`}>
                      {g.emoji}
                    </div>
                    <div className="text-left">
                      <span className="block text-xl font-black text-white uppercase tracking-tight leading-none mb-1 shadow-black/50 drop-shadow-md">
                        {g.label}
                      </span>
                      <span className="text-xs font-bold text-gray-300">{g.desc}</span>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white shadow-lg animate-in zoom-in spin-in-90 duration-300">
                      <span className="material-symbols-outlined font-black text-lg">check</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {/* Botão Salvar Fixo */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/95 dark:via-background-dark/95 to-transparent z-20">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full bg-primary hover:bg-primary/95 py-5 rounded-[2rem] text-white font-black text-lg shadow-2xl shadow-primary/30 flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSaving ? (
            <span className="material-symbols-outlined animate-spin">progress_activity</span>
          ) : (
            <>
              GUARDAR CAMBIOS
              <span className="material-symbols-outlined fill-1">save</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ChangeGoal;
