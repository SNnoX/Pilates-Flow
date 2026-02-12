
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-[480px] mx-auto overflow-x-hidden bg-background-light dark:bg-background-dark">
      <div className="flex items-center justify-between p-4 mt-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-sage-green/10 transition-colors">
          <span className="material-symbols-outlined text-sage-green">arrow_back_ios_new</span>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-sage-green text-xl">self_improvement</span>
          </div>
          <span className="text-[#0e1b13] dark:text-white text-sm font-bold tracking-tight">Pilates en Casa</span>
        </div>
        <div className="w-10"></div> 
      </div>

      <div className="mt-8">
        <h2 className="text-[#0e1b13] dark:text-white tracking-tight text-[32px] font-bold px-6 pt-5 leading-tight">¿Olvidaste tu contraseña?</h2>
        <p className="text-[#0e1b13]/70 dark:text-white/70 text-base font-normal leading-relaxed pt-3 px-6">
          No te preocupes. Ingresa tu correo electrónico y te enviaremos un enlace para restablecerla.
        </p>
      </div>

      <div className="flex flex-col gap-1 px-2 mt-8">
        <div className="flex flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-[#0e1b13] dark:text-white text-sm font-medium leading-normal pb-2">Correo electrónico</p>
            <input 
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#0e1b13] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-[#d1e6da] dark:border-white/10 bg-white dark:bg-[#1a2e23] h-14 placeholder:text-[#50956d]/50 p-[15px] text-base font-normal shadow-sm" 
              placeholder="ejemplo@correo.com" 
              type="email"
            />
          </label>
        </div>
      </div>

      <div className="px-6 pt-6">
        <button className="w-full bg-sage-green hover:bg-sage-green/90 text-white font-bold py-4 rounded-xl transition-colors shadow-md">
          Enviar enlace de recuperación
        </button>
      </div>

      <div className="mt-auto pb-12 px-6">
        <div className="flex flex-col items-center gap-4">
          <button 
            onClick={() => navigate('/login')}
            className="text-sage-green dark:text-primary text-sm font-bold hover:underline py-2"
          >
            Volver al inicio de sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
