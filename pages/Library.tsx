import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { WorkoutProgress } from '../types';
import { GoogleGenAI } from "@google/genai";

const Library: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [difficultyFilter, setDifficultyFilter] = useState('Todas');
  const [search, setSearch] = useState('');
  const [progressData, setProgressData] = useState<Record<string, WorkoutProgress>>({});
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const data: Record<string, WorkoutProgress> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('workout_progress_')) {
        const id = key.replace('workout_progress_', '');
        const saved = localStorage.getItem(key);
        if (saved) data[id] = JSON.parse(saved);
      }
    }
    setProgressData(data);
  }, []);

  // Simular estado de carregamento quando os filtros mudam
  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => setIsSearching(false), 600);
    return () => clearTimeout(timer);
  }, [activeFilter, difficultyFilter, search]);

  const summarizeWorkout = async (workoutName: string) => {
    setAiAnalysis("Analizando entrenamiento...");
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Resume en una frase corta por qué el entrenamiento "${workoutName}" es bueno para la postura y cuánto tiempo toma en promedio.`
      });
      setAiAnalysis(response.text || "Sin análisis disponible.");
    } catch (e) {
      setAiAnalysis("No se pudo cargar el análisis.");
    }
  };

  const videoClasses = [
    {
      id: 'v1',
      title: 'Pilates Flow Matinal',
      desc: 'Comece o dia com energia e mobilidade articular.',
      duration: '15 min',
      img: 'https://images.unsplash.com/photo-1518611012118-29a8d63ee062?auto=format&fit=crop&q=80',
      difficulty: 'Iniciante'
    },
    {
      id: 'v2',
      title: 'Power Pilates Core',
      desc: 'Fortalecimento intenso da região abdominal e lombar.',
      duration: '25 min',
      img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80',
      difficulty: 'Avançado'
    },
    {
      id: 'v3',
      title: 'Alívio de Tensões',
      desc: 'Foco em alongamento e liberação miofascial.',
      duration: '20 min',
      img: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80',
      difficulty: 'Intermediário'
    }
  ];

  const filteredVideos = videoClasses.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(search.toLowerCase()) ||
      v.desc.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty = difficultyFilter === 'Todas' || v.difficulty === difficultyFilter;
    return matchesSearch && matchesDifficulty;
  });

  const exercises = [
    { id: '1', name: 'Hundred Pilates', cat: 'Fortalecimento', icon: 'fitness_center', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80' },
    { id: '2', name: 'Plancha Lateral', cat: 'Core', icon: 'shield', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80' },
    { id: '3', name: 'Puente de Glúteo', cat: 'Glúteos', icon: 'accessibility_new', img: 'https://images.unsplash.com/photo-1518611012118-29a8d63ee062?auto=format&fit=crop&q=80' },
    { id: '4', name: 'Estiramiento Cobra', cat: 'Postura', icon: 'self_improvement', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80' }
  ].filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeFilter === 'Todos' || ex.cat === activeFilter;
    return matchesSearch && matchesCat;
  });

  const SkeletonCard = () => (
    <div className="min-w-[280px] h-64 rounded-[2.5rem] bg-gray-100 dark:bg-white/5 animate-pulse relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
    </div>
  );

  return (
    <div className="flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-32">
      <div className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4">
        <h2 className="text-xl font-extrabold dark:text-white mb-4">Biblioteca</h2>
        <div className="flex items-center bg-white dark:bg-[#1a2e23] rounded-2xl px-4 py-3 shadow-sm border border-black/5 focus-within:ring-2 focus-within:ring-primary/30 transition-all duration-300">
          <span className="material-symbols-outlined text-gray-400 mr-2">search</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm dark:text-white"
            placeholder="Buscar ejercicios o clases..."
          />
        </div>
      </div>

      {aiAnalysis && (
        <div className="mx-4 p-4 bg-primary/10 rounded-2xl mb-4 animate-in fade-in slide-in-from-top-2">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-primary mb-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">spark</span> INSIGHT IA
              </p>
              <p className="text-sm dark:text-white/80 italic">{aiAnalysis}</p>
            </div>
            <button onClick={() => setAiAnalysis(null)} className="text-gray-400 hover:text-red-500 transition-colors active:scale-90">
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Filtros de Categoria */}
      <div className="flex gap-2 px-4 overflow-x-auto no-scrollbar mb-2">
        {['Todos', 'Core', 'Postura', 'Glúteos', 'Fortalecimento'].map(f => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-5 py-2 rounded-full text-[10px] font-black whitespace-nowrap transition-all duration-300 uppercase tracking-tighter active:scale-90 ${activeFilter === f ? 'bg-primary text-black shadow-lg shadow-primary/20 scale-105' : 'bg-white dark:bg-[#1a2e23] text-gray-400 border border-black/5 hover:border-primary/30'}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Filtros de Dificuldade */}
      <div className="flex items-center gap-2 px-4 overflow-x-auto no-scrollbar mb-6">
        <span className="text-[9px] font-black text-gray-400 uppercase mr-1 whitespace-nowrap">Dificultad:</span>
        {['Todas', 'Principiante', 'Intermedio', 'Avanzado'].map(d => (
          <button
            key={d}
            onClick={() => setDifficultyFilter(d)}
            className={`px-4 py-1.5 rounded-xl text-[10px] font-bold whitespace-nowrap transition-all duration-300 active:scale-95 ${difficultyFilter === d ? 'bg-primary/20 text-primary border border-primary/40' : 'bg-transparent text-gray-500 border border-black/5 dark:border-white/5 hover:border-gray-300'}`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Seção: Aulas em Vídeo */}
      <section className="space-y-4 mb-8">
        <div className="px-4 flex items-center justify-between">
          <h3 className="text-[#0d1b13] dark:text-white text-sm font-black uppercase tracking-wider">Clases en Video</h3>
          <span className="text-primary text-[10px] font-bold">{filteredVideos.length} DISPONIBLES</span>
        </div>

        <div className="flex gap-4 px-4 overflow-x-auto no-scrollbar snap-x min-h-[250px]">
          {isSearching ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : filteredVideos.length > 0 ? (
            filteredVideos.map((v) => {
              const isCompleted = progressData[v.id]?.isCompleted;
              return (
                <div
                  key={v.id}
                  className={`min-w-[280px] snap-center group relative overflow-hidden rounded-[2.5rem] bg-white dark:bg-[#1a2e23] border border-black/5 shadow-sm active:scale-[0.98] hover:scale-[1.02] transition-all duration-500 ${isCompleted ? 'opacity-80' : 'opacity-100'}`}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img src={v.img} className={`size-full object-cover transition-transform group-hover:scale-110 duration-700 ${isCompleted ? 'grayscale-[0.4] blur-[1px]' : ''}`} alt={v.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                    {/* Completion Overlay / Checkmark */}
                    {isCompleted && (
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center animate-in fade-in duration-500">
                        <div className="size-16 rounded-full bg-white/90 dark:bg-primary/90 flex items-center justify-center shadow-xl scale-110 animate-in zoom-in duration-300">
                          <span className="material-symbols-outlined text-primary dark:text-black !text-4xl font-black">check</span>
                        </div>
                      </div>
                    )}

                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="bg-primary/20 backdrop-blur-md text-primary text-[8px] font-black px-2 py-0.5 rounded-full border border-primary/20 uppercase">
                        {v.difficulty}
                      </span>
                      {isCompleted && (
                        <span className="bg-green-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full border border-green-400 uppercase flex items-center gap-1 shadow-sm">
                          <span className="material-symbols-outlined text-[10px] font-black">verified</span> COMPLETADO
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="flex items-center gap-1 text-white/70 text-[10px] mb-1">
                        <span className="material-symbols-outlined text-[12px]">schedule</span> {v.duration}
                      </div>
                      <h4 className="text-white text-base font-black leading-tight">{v.title}</h4>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <p className="text-gray-400 text-[11px] leading-relaxed line-clamp-2">{v.desc}</p>
                    <button
                      onClick={() => navigate(`/workout/${v.id}`)}
                      className={`w-full py-2.5 rounded-xl text-black text-xs font-black flex items-center justify-center gap-2 transition-all active:scale-[0.97] shadow-lg ${isCompleted ? 'bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:text-white' : 'bg-primary hover:bg-primary/95 shadow-primary/10'}`}
                    >
                      <span className="material-symbols-outlined text-[18px] fill-1">{isCompleted ? 'replay' : 'play_circle'}</span>
                      {isCompleted ? 'VER DE NUEVO' : 'VER AHORA'}
                    </button>
                    {/* Botão para Insights da IA */}
                    <button
                      onClick={(e) => { e.stopPropagation(); summarizeWorkout(v.title); }}
                      className="w-full py-2 rounded-xl border border-primary/20 text-primary text-[10px] font-black flex items-center justify-center gap-1 hover:bg-primary/5 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                      ANÁLISIS IA
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="w-full py-8 text-center bg-gray-50 dark:bg-white/5 rounded-3xl animate-in zoom-in duration-300">
              <span className="material-symbols-outlined text-4xl text-gray-300 mb-2">search_off</span>
              <p className="text-gray-400 text-xs font-bold">Ninguna clase encontrada para este nivel.</p>
            </div>
          )}
        </div>
      </section>

      <BottomNav />
    </div>
  );
};

export default Library;