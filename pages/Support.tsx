import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Support: React.FC = () => {
    const navigate = useNavigate();

    const faqs = [
        {
            question: "¿Cómo funciona la IA?",
            answer: "La IA analiza tus respuestas y genera un plan personalizado basado en tu nivel, objetivos y frecuencia."
        },
        {
            question: "¿Puedo cambiar mi plan?",
            answer: "Sí, puedes cambiar tu plan en cualquier momento desde la configuración de tu perfil."
        },
        {
            question: "¿Es necesario equipo?",
            answer: "No es estrictamente necesario, pero algunos ejercicios pueden requerir una esterilla o accesorios básicos de Pilates."
        },
        {
            question: "¿Cómo contacto soporte?",
            answer: "Puedes contactar a nuestro equipo de soporte utilizando el botón 'Contactar Soporte' en la parte inferior de esta página."
        }
    ];

    return (
        <div className="flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-10">
            {/* Header */}
            <div className="flex items-center px-4 py-6 sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
                <button
                    onClick={() => navigate(-1)}
                    className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                >
                    <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
                </button>
                <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center mr-10">Soporte</h2>
            </div>

            <main className="flex-1 px-6 space-y-8 overflow-y-auto">

                {/* Help Banner */}
                <div className="bg-[#f3e8ff] dark:bg-[#2d1b4e] rounded-[2rem] p-8 text-center flex flex-col items-center gap-2">
                    <div className="size-16 rounded-2xl bg-white/50 flex items-center justify-center mb-2">
                        <span className="material-symbols-outlined text-4xl text-[#b882ff]">headset_mic</span>
                    </div>
                    <h3 className="text-[#b882ff] font-black text-lg">¿Necesitas ayuda extra?</h3>
                    <p className="text-gray-500 dark:text-gray-300 text-xs font-medium max-w-[200px] leading-relaxed">
                        Nuestro equipo de soporte está disponible 24/7 para ti.
                    </p>
                </div>

                {/* FAQ Section */}
                <div>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-2">PREGUNTAS FRECUENTES</h4>
                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} question={faq.question} answer={faq.answer} />
                        ))}
                    </div>
                </div>

            </main>

            {/* Footer Button */}
            <div className="p-6">
                <button
                    onClick={() => navigate('/contact-support')}
                    className="w-full bg-[#0d1b13] dark:bg-white hover:bg-black/90 dark:hover:bg-gray-200 h-14 rounded-full text-white dark:text-[#0d1b13] font-black text-sm shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-all">
                    <span className="material-symbols-outlined !text-[20px]">mail</span>
                    Contactar Soporte
                </button>
            </div>
        </div>
    );
};

const AccordionItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-white dark:bg-[#1a1622] rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-white/5 transition-all">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-5 text-left"
            >
                <span className="text-[#0d1b13] dark:text-white font-bold text-sm">{question}</span>
                <span className={`material-symbols-outlined text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    expand_more
                </span>
            </button>
            <div
                className={`px-5 text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                {answer}
            </div>
        </div>
    );
};

export default Support;
