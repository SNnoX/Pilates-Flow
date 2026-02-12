
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HelpSupport: React.FC = () => {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: '¿Cómo funciona la IA?', a: 'La IA analiza tus respuestas y genera un plan personalizado basado en tu nivel, objetivos y frecuencia.' },
    { q: '¿Puedo cambiar mi plan?', a: 'Sí, puedes ir a tu perfil y cambiar tu objetivo o nivel en cualquier momento para recalibrar el plan.' },
    { q: '¿Es necesario equipo?', a: 'Depende de tu configuración. Puedes elegir "Sin equipo" para ejercicios solo con tu cuerpo.' },
    { q: '¿Cómo contacto soporte?', a: 'Puedes enviarnos un correo directamente desde el botón inferior.' }
  ];

  return (
    <div className="flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-10">
      <div className="flex items-center px-4 py-6 justify-between sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <button onClick={() => navigate(-1)} className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center">Ayuda</h2>
        <div className="w-10"></div>
      </div>

      <main className="flex-1 px-6 pt-4 space-y-6">
        <div className="bg-primary/10 p-6 rounded-[2rem] text-center space-y-2">
          <span className="material-symbols-outlined text-4xl text-primary">headset_mic</span>
          <h3 className="text-primary font-black text-lg">¿Necesitas ayuda extra?</h3>
          <p className="text-xs text-gray-500 font-bold max-w-[200px] mx-auto">Nuestro equipo de soporte está disponible 24/7 para ti.</p>
        </div>

        <div>
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 px-2">Preguntas Frecuentes</h3>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="bg-white dark:bg-[#1a1622] rounded-2xl p-5 border border-gray-100 dark:border-white/5 cursor-pointer transition-all hover:border-primary/30"
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-sm text-[#0d1b13] dark:text-white">{faq.q}</h4>
                  <span className={`material-symbols-outlined text-gray-400 transition-transform ${openIndex === i ? 'rotate-180' : ''}`}>keyboard_arrow_down</span>
                </div>
                {openIndex === i && (
                  <p className="mt-3 text-xs text-gray-500 leading-relaxed animate-in fade-in slide-in-from-top-1">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      <div className="p-6">
        <button
          onClick={() => navigate('/contact-support')}
          className="w-full bg-[#0d1b13] dark:bg-white dark:text-black py-4 rounded-full text-white font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl hover:bg-black/90">
          <span className="material-symbols-outlined text-lg">mail</span>
          Contactar Soporte
        </button>
      </div>
    </div>
  );
};

export default HelpSupport;
