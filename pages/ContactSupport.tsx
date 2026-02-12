import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ContactSupport: React.FC = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'selection' | 'email_form' | 'success'>('selection');

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: 'Problema técnico',
        message: ''
    });

    const handleSendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setActiveTab('success');
        }, 1000);
    };

    const handleWhatsAppClick = () => {
        window.open('https://wa.me/1234567890', '_blank');
    };

    return (
        <div className="flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-10">
            {/* Header */}
            <div className="flex items-center px-4 py-6 sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
                <button
                    onClick={() => {
                        if (activeTab === 'email_form') setActiveTab('selection');
                        else navigate(-1);
                    }}
                    className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                >
                    <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
                </button>
                <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center mr-10">Soporte</h2>
            </div>

            <main className="flex-1 px-6 space-y-6 overflow-y-auto">

                {/* Success State */}
                {activeTab === 'success' ? (
                    <div className="flex flex-col items-center justify-center h-full pt-20 text-center animate-fade-in">
                        <div className="size-24 bg-[#f3e8ff] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-purple-500/20">
                            <span className="material-symbols-outlined text-5xl text-[#b882ff]">check_circle</span>
                        </div>
                        <h2 className="text-2xl font-black text-[#0d1b13] dark:text-white mb-2">Mensaje enviado 💜</h2>
                        <p className="text-gray-500 dark:text-gray-300 text-sm max-w-[260px] leading-relaxed">
                            Recibimos tu mensaje. Nuestro equipo te responderá lo antes posible.
                        </p>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="mt-10 bg-[#b882ff] text-white font-bold py-4 px-10 rounded-full shadow-xl shadow-purple-500/20 active:scale-95 transition-transform"
                        >
                            Volver al inicio
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Welcome Banner */}
                        <div className="bg-[#f3e8ff] dark:bg-[#2d1b4e] rounded-[2rem] p-8 relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-[#b882ff] font-black text-2xl mb-2">¿Necesitas ayuda?</h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm font-medium leading-relaxed max-w-[220px]">
                                    Nuestro equipo está listo para ayudarte lo más rápido posible.
                                </p>
                            </div>
                            <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[120px] text-[#b882ff]/10 rotate-12">support_agent</span>
                        </div>

                        {activeTab === 'selection' && (
                            <div className="space-y-6 animate-fade-in">
                                <h4 className="text-[#0d1b13] dark:text-white font-bold text-lg">Elige cómo quieres hablar con nosotros</h4>

                                <div className="grid gap-4">
                                    {/* WhatsApp Button */}
                                    <button
                                        onClick={handleWhatsAppClick}
                                        className="bg-white dark:bg-[#1a1622] p-6 rounded-[2rem] border border-gray-100 dark:border-white/5 shadow-sm flex items-center gap-4 hover:shadow-md transition-all active:scale-[0.98] text-left group"
                                    >
                                        <div className="size-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                                            <span className="material-symbols-outlined text-3xl">chat</span>
                                        </div>
                                        <div className="flex-1">
                                            <h5 className="font-black text-[#0d1b13] dark:text-white text-base">Hablar por WhatsApp</h5>
                                            <p className="text-xs text-green-600 font-bold mt-1">Respuesta rápida</p>
                                        </div>
                                        <span className="material-symbols-outlined text-gray-300">chevron_right</span>
                                    </button>

                                    {/* Email Button */}
                                    <button
                                        onClick={() => setActiveTab('email_form')}
                                        className="bg-white dark:bg-[#1a1622] p-6 rounded-[2rem] border border-gray-100 dark:border-white/5 shadow-sm flex items-center gap-4 hover:shadow-md transition-all active:scale-[0.98] text-left group"
                                    >
                                        <div className="size-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                                            <span className="material-symbols-outlined text-3xl">mail</span>
                                        </div>
                                        <div className="flex-1">
                                            <h5 className="font-black text-[#0d1b13] dark:text-white text-base">Enviar un correo</h5>
                                            <p className="text-xs text-purple-600 font-bold mt-1">Responderemos en 24h</p>
                                        </div>
                                        <span className="material-symbols-outlined text-gray-300">chevron_right</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'email_form' && (
                            <form onSubmit={handleSendEmail} className="space-y-5 animate-fade-in">
                                <h4 className="text-[#0d1b13] dark:text-white font-bold text-lg">Enviar mensaje al soporte</h4>

                                {/* Name */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Nombre</label>
                                    <input
                                        required
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Tu nombre"
                                        className="w-full h-14 bg-white dark:bg-[#1a1622] border border-gray-100 dark:border-white/5 rounded-2xl px-6 text-[#0d1b13] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#b882ff]/50 transition-all placeholder:text-gray-300"
                                    />
                                </div>

                                {/* Email */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Correo electrónico</label>
                                    <input
                                        required
                                        type="email"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="tu@email.com"
                                        className="w-full h-14 bg-white dark:bg-[#1a1622] border border-gray-100 dark:border-white/5 rounded-2xl px-6 text-[#0d1b13] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#b882ff]/50 transition-all placeholder:text-gray-300"
                                    />
                                </div>

                                {/* Subject */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Asunto</label>
                                    <div className="relative">
                                        <select
                                            value={formData.subject}
                                            onChange={e => setFormData({ ...formData, subject: e.target.value })}
                                            className="w-full h-14 bg-white dark:bg-[#1a1622] border border-gray-100 dark:border-white/5 rounded-2xl px-6 text-[#0d1b13] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#b882ff]/50 transition-all appearance-none"
                                        >
                                            <option>Problema técnico</option>
                                            <option>Duda sobre mi plan</option>
                                            <option>Pagos / Suscripción</option>
                                            <option>Sugerencia</option>
                                            <option>Otro</option>
                                        </select>
                                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">expand_more</span>
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Mensaje</label>
                                    <textarea
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Describe tu problema o duda con el mayor detalle posible..."
                                        className="w-full bg-white dark:bg-[#1a1622] border border-gray-100 dark:border-white/5 rounded-2xl p-6 text-[#0d1b13] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#b882ff]/50 transition-all placeholder:text-gray-300 resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-[#b882ff] hover:bg-[#a56eff] h-14 rounded-full text-white font-black text-sm shadow-xl shadow-purple-500/20 flex items-center justify-center gap-2 active:scale-95 transition-all mt-4"
                                >
                                    <span className="material-symbols-outlined !text-[20px]">send</span>
                                    Enviar mensaje
                                </button>
                            </form>
                        )}
                    </>
                )}

            </main>
        </div>
    );
};

export default ContactSupport;
