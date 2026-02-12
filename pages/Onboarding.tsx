
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { Goal, Level, Frequency, UserProfile, TrainingPlan, WeekPlan, DayPlan, Exercise } from '../types';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useUser();
  const [step, setStep] = useState(1);
  const totalSteps = 5;
  const [isGenerating, setIsGenerating] = useState(false);

  const [formData, setFormData] = useState<Partial<UserProfile>>({
    name: user?.name || 'Usuario',
    age: user?.age || 25,
    goal: user?.goal,
    level: (user?.nivel_selecionado?.toLowerCase() as Level) || undefined,
    frequency: user?.frequency
  });

  const generatePlan = (data: Partial<UserProfile>): TrainingPlan => {
    const level = data.level || 'principiante';
    const goal = data.goal || 'postura';
    const freq = data.frequency || '3_dias';

    const exerciseTitles: Record<Goal, string[]> = {
      'bajar_peso': ['Pilates Cardio Flow', 'Full Body Burn', 'Power House HIIT', 'Metabolic Mat'],
      'tonificar': ['Sculpt & Tone Core', 'Legs & Glutes Power', 'Upper Body Definition', 'Total Body Strength'],
      'postura': ['Spine Alignment', 'Shoulder Mobility', 'Neck Relief Flow', 'Back Health Mastery'],
      'alivio_dolor': ['Gentle Stretching', 'Lumbar Support', 'Joint Mobility', 'Relax & Restore']
    };

    const thumbnails = [
      'https://images.unsplash.com/photo-1518611012118-29a8d63ee062?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80'
    ];

    const weeks: WeekPlan[] = [1, 2, 3, 4].map(w => {
      const days: DayPlan[] = [1, 2, 3, 4, 5, 6, 7].map(d => {
        const exercises: Exercise[] = [1, 2].map(exIdx => ({
          video_id: `v-${w}-${d}-${exIdx}`,
          title: exerciseTitles[goal][(w + d + exIdx) % 4],
          duration: '12 min',
          durationSeconds: 720,
          focus: goal,
          thumbnail: thumbnails[(w + d + exIdx) % 4],
          level: level
        }));
        return {
          day: d,
          total_duration: '24 min',
          workout: exercises
        };
      });
      return {
        week: w,
        focus: w === 1 ? 'Adaptación' : w === 2 ? 'Progresión' : 'Consolidación',
        days
      };
    });

    return {
      level,
      goal,
      duration: '30 días',
      sessions_per_week: freq,
      weeks
    };
  };

  const handleFinish = (finalData: Partial<UserProfile> = formData) => {
    setIsGenerating(true);
    setTimeout(() => {
      const generatedPlan = generatePlan(finalData);

      // Update global user context
      updateUser(finalData);

      // Save plan to legacy local storage if still used by App.tsx (optional fallback)
      localStorage.setItem('training_plan_user', JSON.stringify(generatedPlan));

      navigate('/dashboard');
    }, 3000);
  };

  const isStepValid = () => {
    switch (step) {
      case 1: return !!formData.goal;
      case 2: return !!formData.level;
      case 3: return !!formData.frequency;
      case 4: return !!formData.location;
      case 5: return !!formData.sessionDuration;
      default: return false;
    }
  };

  const nextStep = () => {
    if (step < totalSteps && isStepValid()) setStep(step + 1);
    else if (step === totalSteps) handleFinish();
  };

  const stepOptions = {
    goals: [
      { id: 'bajar_peso', label: 'Bajar de Peso', emoji: '🔥', img: 'https://images.unsplash.com/photo-1517836357463-c25dfe1b9058?auto=format&fit=crop&q=80' },
      { id: 'tonificar', label: 'Tonificar', emoji: '💪', img: 'https://images.unsplash.com/photo-1574680096141-1cddd32e0807?auto=format&fit=crop&q=80' },
      { id: 'postura', label: 'Mejorar Postura', emoji: '🧘‍♀️', img: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&q=80' },
      { id: 'alivio_dolor', label: 'Alivio de Dolor', emoji: '🌿', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80' }
    ],
    levels: [
      { id: 'principiante', label: 'Principiante', desc: 'Nunca he hecho Pilates', emoji: '🌱' },
      { id: 'intermedio', label: 'Intermedio', desc: 'Conozco lo básico', emoji: '🤸' },
      { id: 'avanzado', label: 'Avanzado', desc: 'Entreno regularmente', emoji: '⚡' }
    ],
    frequencies: [
      { id: '3_dias', label: '3 veces por semana', emoji: '📅' },
      { id: '4_dias', label: '4 veces por semana', emoji: '📈' },
      { id: '5_dias', label: '5 o más veces', emoji: '🏆' }
    ],
    locations: [
      { id: 'en_casa', label: 'En casa (Sin equipo)', emoji: '🏠', img: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&q=80' },
      { id: 'con_accesorios', label: 'Con accesorios', emoji: '🎾', img: 'https://images.unsplash.com/photo-1518611012118-29a8d63ee062?auto=format&fit=crop&q=80' }
    ],
    times: [
      { val: '15', label: '15 min', emoji: '⏱️' },
      { val: '30', label: '30 min', emoji: '⏳' },
      { val: '45', label: '45 min', emoji: '🚀' }
    ]
  };

  return (
    <div className="flex h-screen w-full flex-col bg-white dark:bg-background-dark overflow-hidden">
      {/* Header with Progress Bar */}
      <div className="p-6 pb-2 space-y-4">
        <div className="flex items-center justify-between">
          <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="p-2 -ml-2 text-[#0d1b13] dark:text-white active:scale-90 transition-transform">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em]">PASO {step} DE {totalSteps}</span>
          <div className="w-10"></div>
        </div>
        <div className="h-1.5 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-primary transition-all duration-700 ease-out shadow-[0_0_10px_rgba(184,130,255,0.4)]" style={{ width: `${(step / totalSteps) * 100}%` }}></div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 flex flex-col justify-start pt-6">
        {isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-8 animate-in fade-in zoom-in duration-1000">
            <div className="relative">
              <div className="size-24 border-4 border-primary/20 rounded-full animate-ping absolute inset-0"></div>
              <div className="size-24 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl fill-1">auto_awesome</span>
              </div>
            </div>
            <div className="text-center space-y-3">
              <h2 className="text-3xl font-black text-[#0d1b13] dark:text-white tracking-tighter">Personalizando tu Plan</h2>
              <p className="text-gray-400 text-sm max-w-[250px] mx-auto leading-relaxed">Analizando tus metas y nivel de experiencia para crear la rutina perfecta...</p>
            </div>
          </div>
        ) : (
          <div key={step} className="space-y-6 animate-in slide-in-from-right-8 fade-in duration-500 ease-out pb-32">
            {step === 1 && (
              <>
                <div className="space-y-1 mb-6">
                  <h1 className="text-3xl font-black text-[#0d1b13] dark:text-white tracking-tighter leading-tight">¿Cuál es tu objetivo?</h1>
                  <p className="text-gray-400 text-[13px] font-medium">Elige el foco principal de tu entrenamiento.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {stepOptions.goals.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => setFormData({ ...formData, goal: g.id as Goal })}
                      className={`relative aspect-[1/1.2] rounded-[2rem] overflow-hidden transition-all duration-500 group ${formData.goal === g.id
                        ? 'ring-4 ring-primary ring-offset-4 ring-offset-white dark:ring-offset-[#0d1b13] scale-105 shadow-2xl shadow-primary/30 z-10'
                        : 'hover:scale-105 hover:shadow-xl opacity-90 hover:opacity-100'
                        }`}
                    >
                      {/* Image Background */}
                      <img
                        src={g.img}
                        className={`absolute inset-0 size-full object-cover transition-transform duration-700 ${formData.goal === g.id ? 'scale-110' : 'group-hover:scale-110'
                          }`}
                        alt=""
                      />

                      {/* Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${formData.goal === g.id ? 'opacity-90' : 'opacity-60 group-hover:opacity-80'
                        }`}></div>

                      {/* Content */}
                      <div className="absolute inset-0 flex flex-col justify-end p-5 text-left">
                        <div className={`size-10 rounded-full flex items-center justify-center text-xl mb-3 backdrop-blur-md transition-all ${formData.goal === g.id ? 'bg-primary text-white scale-110 shadow-lg' : 'bg-white/20 text-white'
                          }`}>
                          {g.emoji}
                        </div>
                        <span className="text-white font-black text-lg leading-none tracking-tight shadow-black/50 drop-shadow-md">
                          {g.label}
                        </span>
                        {formData.goal === g.id && (
                          <div className="h-1 w-8 bg-primary rounded-full mt-2 animate-in slide-in-from-left duration-300"></div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-1 mb-6">
                  <h1 className="text-3xl font-black text-[#0d1b13] dark:text-white tracking-tighter leading-tight">¿Cuál es tu nivel?</h1>
                  <p className="text-gray-400 text-[13px] font-medium">Sé honesto para evitar lesiones.</p>
                </div>
                <div className="space-y-4">
                  {stepOptions.levels.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => {
                        const levelMap: Record<string, 'Iniciante' | 'Intermediario' | 'Avancado'> = {
                          'principiante': 'Iniciante',
                          'intermedio': 'Intermediario',
                          'avanzado': 'Avancado'
                        };
                        // We store 'level' for the plan generator (legacy) and 'nivel_selecionado' for the global state
                        setFormData({
                          ...formData,
                          level: l.id as Level,
                          nivel_selecionado: levelMap[l.id]
                        } as any);
                      }}
                      className={`w-full flex items-center gap-5 p-6 rounded-[2.5rem] border-2 transition-all duration-300 active:scale-98 ${formData.level === l.id ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-gray-100 bg-white'}`}
                    >
                      <div className="size-16 rounded-3xl bg-gray-50 dark:bg-white/5 flex items-center justify-center text-3xl shrink-0">
                        {l.emoji}
                      </div>
                      <div className="flex-1 text-left">
                        <span className="block text-sm font-black uppercase tracking-tight text-[#333] dark:text-white">{l.label}</span>
                        <span className="text-[11px] text-gray-400 font-bold">{l.desc}</span>
                      </div>
                      {formData.level === l.id && <span className="material-symbols-outlined text-primary font-black">check_circle</span>}
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="space-y-1 mb-6">
                  <h1 className="text-3xl font-black text-[#0d1b13] dark:text-white tracking-tighter leading-tight">¿Frecuencia semanal?</h1>
                  <p className="text-gray-400 text-[13px] font-medium">¿Cuántos días planeas dedicar al Pilates?</p>
                </div>
                <div className="space-y-4">
                  {stepOptions.frequencies.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFormData({ ...formData, frequency: f.id as Frequency })}
                      className={`w-full flex items-center gap-6 p-6 rounded-[2.5rem] border-2 transition-all duration-300 active:scale-98 ${formData.frequency === f.id ? 'border-primary bg-primary/5 shadow-lg' : 'border-gray-100 bg-white'}`}
                    >
                      <span className="text-3xl">{f.emoji}</span>
                      <span className="text-sm font-black text-[#333] dark:text-white uppercase tracking-tight">{f.label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div className="space-y-1 mb-6">
                  <h1 className="text-3xl font-black text-[#0d1b13] dark:text-white tracking-tighter leading-tight">¿Dónde entrenarás?</h1>
                  <p className="text-gray-400 text-[13px] font-medium">Esto define si usaremos accesorios.</p>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {stepOptions.locations.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => setFormData({ ...formData, location: loc.id as any })}
                      className={`group relative h-36 rounded-[2.5rem] overflow-hidden transition-all duration-300 hover:shadow-xl active:scale-98 ${formData.location === loc.id
                        ? 'ring-4 ring-primary ring-offset-4 ring-offset-white dark:ring-offset-[#0d1b13] scale-[1.02] shadow-2xl shadow-primary/30 z-10'
                        : ''
                        }`}
                    >
                      <img src={loc.img} className="absolute inset-0 size-full object-cover brightness-[0.6] group-hover:brightness-[0.4] group-hover:scale-105 transition-all duration-700" alt="" />
                      <div className="absolute inset-0 flex items-center px-10 gap-6">
                        <div className={`size-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-lg ring-1 ring-white/30 transition-transform ${formData.location === loc.id ? 'bg-primary text-white scale-110' : 'group-hover:scale-110'}`}>
                          {loc.emoji}
                        </div>
                        <span className="text-xl font-black text-white uppercase tracking-tight shadow-black/50 drop-shadow-md">{loc.label}</span>
                        {formData.location === loc.id && (
                          <div className="ml-auto size-8 rounded-full bg-primary flex items-center justify-center animate-in zoom-in duration-300">
                            <span className="material-symbols-outlined text-white text-sm font-black">check</span>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <div className="space-y-1 mb-6">
                  <h1 className="text-3xl font-black text-[#0d1b13] dark:text-white tracking-tighter leading-tight">¿Duración ideal?</h1>
                  <p className="text-gray-400 text-[13px] font-medium">Sesiones cortas o completas.</p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {stepOptions.times.map((t) => (
                    <button
                      key={t.val}
                      onClick={() => {
                        const newData = { ...formData, sessionDuration: t.val };
                        setFormData(newData);
                        handleFinish(newData);
                      }}
                      className="flex flex-col items-center justify-center h-44 rounded-[2rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary/30 transition-all group active:scale-95"
                    >
                      <div className="size-16 rounded-3xl bg-gray-50 group-hover:bg-primary/10 flex items-center justify-center text-3xl mb-4 transition-colors">
                        <span className="group-hover:scale-110 transition-transform duration-300">{t.emoji}</span>
                      </div>
                      <span className="text-base font-black text-[#0d1b13] dark:text-[#333] group-hover:text-primary transition-colors">{t.label}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {!isGenerating && (
        <div className="p-6 pb-12 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-gray-100 dark:border-white/5">
          <button
            onClick={nextStep}
            disabled={!isStepValid()}
            className={`w-full py-5 rounded-3xl text-white font-black text-lg shadow-2xl transition-all flex items-center justify-center gap-3 ${isStepValid()
              ? 'bg-primary shadow-primary/30 active:scale-[0.97] hover:brightness-105'
              : 'bg-gray-300 cursor-not-allowed shadow-none opacity-70'
              }`}
          >
            {step === totalSteps ? (
              <>FINALIZAR <span className="material-symbols-outlined fill-1">stars</span></>
            ) : (
              <>CONTINUAR <span className="material-symbols-outlined">arrow_forward</span></>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default Onboarding;
