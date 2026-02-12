
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Splash: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-end overflow-hidden bg-black font-display">

      {/* Imagem de Fundo (Full Screen) */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=1887&auto=format&fit=crop"
          alt="Pilates Standing"
          className="w-full h-full object-cover opacity-90"
        />
        {/* Gradiente Escuro para legibilidade do texto */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
      </div>

      {/* Conteúdo Centralizado/Sobreposto (Sem painel branco) */}
      <div className="relative z-10 w-full px-8 pb-12 flex flex-col items-center text-center">

        {/* Logo/Ícone Flutuante com efeito Glass */}
        <div className="mb-auto mt-24 flex flex-col items-center animate-in fade-in zoom-in duration-700">
          <div className="size-24 bg-white/10 backdrop-blur-lg rounded-[2rem] flex items-center justify-center mb-6 border border-white/20 shadow-2xl">
            <span className="material-symbols-outlined text-white text-5xl drop-shadow-lg">self_improvement</span>
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight drop-shadow-md">
            Pilates<span className="text-[#b882ff]">Casa</span>
          </h1>
        </div>

        {/* Textos */}
        <div className="space-y-4 mb-10 max-w-sm animate-in slide-in-from-bottom-8 duration-700 delay-100">
          {/* Detalhe decorativo */}
          <div className="w-12 h-1 bg-[#b882ff] rounded-full mx-auto mb-6 opacity-80 shadow-[0_0_10px_#b882ff]"></div>

          <h2 className="text-3xl font-bold text-white leading-tight drop-shadow-sm">
            Tu camino hacia la salud <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b882ff] to-white">organizado y guiado.</span>
          </h2>

          <p className="text-gray-300 text-sm font-medium leading-relaxed px-4 text-shadow-sm">
            Un día a la vez, un movimiento a la vez. Desbloquea tu mejor versión con el poder de Pilates.
          </p>
        </div>

        {/* Botão Principal */}
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-[#8257e5] hover:bg-[#7144d6] text-white h-16 rounded-full font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(130,87,229,0.4)] transition-all active:scale-[0.98] flex items-center justify-center gap-3 group mb-4 border border-white/10 backdrop-blur-sm"
        >
          INICIAR TRANSFORMACIÓN
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>

        <button
          onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
          className="text-xs text-gray-500 underline mb-6 hover:text-white transition-colors"
        >
          Restablecer Aplicación (Corregir Errores)
        </button>

        {/* Rodapé Informativo */}
        <div className="flex justify-center gap-8 w-full border-t border-white/10 pt-5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <span className="material-symbols-outlined text-[14px] text-[#b882ff]">verified</span>
            ENFOQUE TOTAL
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <span className="material-symbols-outlined text-[14px] text-[#b882ff]">calendar_today</span>
            DÍA A DÍA
          </div>
        </div>

      </div>
    </div>
  );
};

export default Splash;
