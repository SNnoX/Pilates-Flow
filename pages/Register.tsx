
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { useUser } from '../contexts/UserContext';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { refreshUser } = useUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const result = authService.register({
      name,
      email,
      goal: 'postura' // Default goal, can be changed in onboarding
    });

    if (result.success) {
      refreshUser();
      // Navegar a onboarding para generar el plan dinámico
      navigate('/onboarding');
    } else {
      setError(result.message || 'Error al registrar');
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white overflow-x-hidden">
      <div className="relative h-[45vh] w-full shrink-0">
        <img
          src="/login-bg.jpg"
          className="size-full object-cover"
          alt="Pilates Background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>

        <div className="absolute bottom-4 left-0 right-0 text-center px-6">
          <h1 className="text-[#333] text-4xl font-black tracking-tight mb-2">Pilates Flow</h1>
          <p className="text-gray-500 text-sm font-medium">Tu jornada de transformación comienza aquí.</p>
        </div>
      </div>

      <div className="flex-1 px-8 pt-8 flex flex-col items-center">
        <div className="w-full bg-[#f1f3f5] p-1.5 rounded-full flex mb-10">
          <button
            onClick={() => navigate('/login')}
            className="flex-1 py-3 rounded-full text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors"
          >
            Entrar
          </button>
          <button className="flex-1 bg-white py-3 rounded-full text-sm font-bold text-[#333] shadow-sm">
            Registrar
          </button>
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-8">
          {error && (
            <div className="bg-red-50 text-red-500 text-sm p-4 rounded-xl text-center font-bold">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Nombre</label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="w-full h-16 bg-[#f8f9fa] border border-gray-100 rounded-[2rem] px-8 text-[#333] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">E-mail</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="w-full h-16 bg-[#f8f9fa] border border-gray-100 rounded-[2rem] px-8 text-[#333] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>

          <div className="pt-6 pb-12">
            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-white h-16 rounded-[2rem] font-bold text-lg shadow-xl shadow-primary/20 transition-all active:scale-[0.98]"
            >
              Crear Cuenta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
