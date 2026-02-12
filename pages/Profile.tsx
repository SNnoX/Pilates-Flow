import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { useUser } from '../contexts/UserContext';
import { userService } from '../services/userService';
import ImageCropper from '../components/ImageCropper';


const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useUser();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cropper state
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [showCropper, setShowCropper] = useState(false);

  if (!user) return null;

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setImageSrc(reader.result?.toString() || null);
        setShowCropper(true);
      });
      reader.readAsDataURL(file);
    }
    // Reset
    event.target.value = '';
  };

  const onCropComplete = async (croppedImageBlob: Blob) => {
    try {
      const file = new File([croppedImageBlob], "profile_pic.jpg", { type: "image/jpeg" });
      const photoUrl = await userService.uploadProfilePicture(file);
      updateUser({ photo_url: photoUrl });
      setShowCropper(false);
      setImageSrc(null);
    } catch (err) {
      alert("Error uploading cropped image: " + (err as Error).message);
    }
  };

  const onCropCancel = () => {
    setShowCropper(false);
    setImageSrc(null);
  }

  return (
    <>
      {showCropper && imageSrc && (
        <ImageCropper
          imageSrc={imageSrc}
          onCropComplete={onCropComplete}
          onCancel={onCropCancel}
        />
      )}
      <div className="flex h-full min-h-screen w-full flex-col bg-white dark:bg-background-dark pb-32">
        {/* Header */}
        <div className="flex items-center px-4 py-6 justify-between sticky top-0 z-10 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
          <button
            onClick={() => navigate(-1)}
            className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
          >
            <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
          </button>
          <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center">Perfil</h2>
          <div className="w-10"></div>
        </div>

        {/* Avatar Section */}
        <div className="flex flex-col items-center px-4 pt-4 pb-8">
          <div className="relative mb-4 group cursor-pointer" onClick={handlePhotoClick}>
            {/* Hidden Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/png, image/jpeg, image/webp"
            />

            <div
              className="size-32 rounded-full border-4 border-white dark:border-[#211b2b] shadow-[0_10px_40px_rgba(0,0,0,0.1)] overflow-hidden bg-gray-100 flex items-center justify-center"
              style={user.photo_url ? {
                backgroundImage: `url("${user.photo_url}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              } : {}}
            >
              {!user.photo_url && (
                <span className="text-4xl font-bold text-gray-400">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <button className="absolute bottom-1 right-1 size-8 bg-white dark:bg-[#211b2b] rounded-full shadow-lg flex items-center justify-center text-primary border border-gray-100 dark:border-white/5 transition-transform active:scale-90 hover:scale-110">
              <span className="material-symbols-outlined !text-lg">photo_camera</span>
            </button>
          </div>
          <h3 className="text-[#0d1b13] dark:text-white text-2xl font-black tracking-tight">{user.name}</h3>
          <div className="flex items-center gap-1.5 mt-1.5 text-[#4c9a6c]">
            <span className="material-symbols-outlined text-[16px] fill-1">accessibility_new</span>
            <span className="text-[11px] font-black uppercase tracking-widest">Objetivo: {user.goal.replace('_', ' ')}</span>
          </div>
          {user.lastWorkoutDate && (
            <div className="mt-2 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
              Último entrenamiento: {new Date(user.lastWorkoutDate).toLocaleDateString()}
            </div>
          )}
        </div>

        {/* Achievements Section */}
        <div className="px-6 mb-6">
          <h4 className="text-[#0d1b13] dark:text-white text-sm font-black mb-3 px-1 uppercase tracking-wider">Logros</h4>
          <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar">
            {user.achievements && user.achievements.length > 0 ? (
              user.achievements.map((achId) => {
                const badges: Record<string, { label: string; icon: string; bg: string; text: string }> = {
                  'first_workout': { label: 'PRIMERO', icon: 'emoji_events', bg: 'bg-orange-400', text: 'text-white' },
                  '7_days_streak': { label: '7 DÍAS', icon: 'military_tech', bg: 'bg-yellow-400', text: 'text-white' },
                  'master': { label: 'MAESTRO', icon: 'workspace_premium', bg: 'bg-purple-400', text: 'text-white' },
                  'core_active': { label: 'CORE ACTIVO', icon: 'star', bg: 'bg-blue-400', text: 'text-white' },
                  'workspace_10': { label: '10 CLASES', icon: 'fitness_center', bg: 'bg-green-400', text: 'text-white' },
                  'month_warrior': { label: 'GUERRERO MENSUAL', icon: 'local_fire_department', bg: 'bg-red-400', text: 'text-white' }
                };
                const badge = badges[achId] || { label: achId.replace('_', ' '), icon: 'emoji_events', bg: 'bg-gray-100', text: 'text-gray-600' };

                return (
                  <div key={achId} className="flex flex-col items-center gap-2 min-w-[90px]">
                    <div className={`size-16 rounded-full flex items-center justify-center relative bg-white dark:bg-[#1a1622] text-white shadow-[0_0_15px_rgba(76,175,80,0.4)]`}>
                      <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${badge.bg} opacity-20 animate-pulse`}></div>
                      <div className={`relative z-10 size-12 rounded-full flex items-center justify-center bg-gradient-to-br ${badge.bg}`}>
                        <span className="material-symbols-outlined !text-2xl drop-shadow-md">{badge.icon}</span>
                      </div>
                    </div>
                    <span className="text-[9px] font-black text-[#0d1b13] dark:text-white uppercase tracking-tight text-center leading-none max-w-[80px]">{badge.label}</span>
                  </div>
                );
              })
            ) : (
              <div className="w-full text-center py-6 bg-gray-50 dark:bg-white/5 rounded-2xl border border-dashed border-gray-200 dark:border-white/10">
                <span className="text-xs text-gray-400 font-bold">¡Completa tu primer entrenamiento!</span>
              </div>
            )}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-4 px-6 mb-8">
          <div className="bg-[#fcfaff] dark:bg-[#1a1622] border border-gray-100 dark:border-white/5 p-6 rounded-[2.5rem] flex flex-col items-center text-center shadow-sm">
            <span className="text-3xl font-black text-[#0d1b13] dark:text-white">{user.workoutsDone || 0}</span>
            <span className="text-[9px] font-black text-[#4c9a6c] uppercase tracking-widest mt-1">Entrenamientos</span>
          </div>
          <div className="bg-[#fcfaff] dark:bg-[#1a1622] border border-gray-100 dark:border-white/5 p-6 rounded-[2.5rem] flex flex-col items-center text-center shadow-sm">
            <span className="text-3xl font-black text-[#0d1b13] dark:text-white">{user.totalMinutes || 0}</span>
            <span className="text-[9px] font-black text-[#4c9a6c] uppercase tracking-widest mt-1">Minutos Totales</span>
          </div>
        </div>



        {/* Home Button (Match the Screenshot) */}
        <div className="px-6 mb-10">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-[#b882ff] py-4.5 rounded-full text-white font-black text-sm flex items-center justify-center gap-2.5 shadow-xl shadow-primary/25 active:scale-[0.98] transition-all"
          >
            <span className="material-symbols-outlined fill-1 !text-[20px]">home</span>
            Volver a la Pantalla Inicial
          </button>
        </div>

        {/* Settings List */}
        <div className="px-6 space-y-2">
          <h4 className="text-[#0d1b13] dark:text-white text-lg font-black mb-4 px-1">General</h4>
          <div className="space-y-2">
            {[
              { label: 'Cambiar objetivo', icon: 'track_changes', path: '/change-goal' },
              { label: 'Soporte', icon: 'headset_mic', path: '/support' },
              { label: 'Configuración', icon: 'tune', path: '/settings' }
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => item.path !== '#' && navigate(item.path)}
                className="w-full flex items-center justify-between py-2 px-1 hover:bg-gray-50 dark:hover:bg-white/5 rounded-2xl transition-colors text-left group"
              >
                <div className="flex items-center gap-4">
                  <div className="size-11 bg-[#f0f9f4] dark:bg-[#1a2e23] text-[#4c9a6c] rounded-[1.2rem] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined !text-[22px]">{item.icon}</span>
                  </div>
                  <span className="text-[#0d1b13] dark:text-white font-bold text-sm">{item.label}</span>
                </div>
                <span className="material-symbols-outlined text-gray-300 !text-xl transition-transform group-hover:translate-x-1">chevron_right</span>
              </button>
            ))}
          </div>
        </div>

        {!showCropper && <BottomNav />}
      </div>
    </>
  );
};

export default Profile;
