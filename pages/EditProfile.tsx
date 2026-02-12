import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { userService } from '../services/userService';
import Avatar from '../components/Avatar';
import ImageCropper from '../components/ImageCropper';

const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useUser();

  // Local state for form inputs
  const [name, setName] = useState(user?.name || '');
  const [age, setAge] = useState(user?.age?.toString() || '');
  const [weight, setWeight] = useState(user?.weight?.toString() || '');
  const [height, setHeight] = useState(user?.height?.toString() || '');
  const [isSaving, setIsSaving] = useState(false);

  // Cropper state
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [showCropper, setShowCropper] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      updateUser({
        name,
        age: age ? parseInt(age) : undefined,
        weight: weight ? parseFloat(weight) : undefined,
        height: height ? parseFloat(height) : undefined
      });
      navigate(-1);
    }, 800);
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setImageSrc(reader.result?.toString() || null);
        setShowCropper(true);
      });
      reader.readAsDataURL(file);
    }
    // Reset inputs so same file can be selected again
    e.target.value = '';
  };

  const onCropComplete = async (croppedImageBlob: Blob) => {
    try {
      // Create a File object from the Blob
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
      <div className="flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-10">
        <div className="flex items-center px-4 py-6 justify-between sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
          <button onClick={() => navigate(-1)} className="text-[#0d1b13] dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined !text-xl">arrow_back_ios_new</span>
          </button>
          <h2 className="text-[#0d1b13] dark:text-white text-lg font-black flex-1 text-center">Editar Perfil</h2>
          <div className="w-10"></div>
        </div>

        <main className="flex-1 px-6 pt-4 space-y-6">
          <div className="flex justify-center mb-6">
            <div className="relative group cursor-pointer" onClick={handlePhotoClick}>
              {/* Hidden Input */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handlePhotoChange}
                className="hidden"
                accept="image/png, image/jpeg, image/webp"
              />

              <div
                className="size-28 rounded-full overflow-hidden border-4 border-white dark:border-[#211b2b] shadow-lg flex items-center justify-center bg-gray-100 dark:bg-gray-800"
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
              <button className="absolute bottom-0 right-0 bg-[#b882ff] text-white p-2 rounded-full border-2 border-white dark:border-[#211b2b] shadow-md active:scale-90 transition-transform">
                <span className="material-symbols-outlined text-sm font-bold">photo_camera</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Nombre Completo</label>
              <input
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-14 bg-white dark:bg-[#1a1622] border border-gray-100 dark:border-white/5 rounded-2xl px-6 text-[#0d1b13] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Edad</label>
                <input
                  name="age"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full h-14 bg-white dark:bg-[#1a1622] border border-gray-100 dark:border-white/5 rounded-2xl px-6 text-[#0d1b13] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Peso (kg)</label>
                <input
                  name="weight"
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full h-14 bg-white dark:bg-[#1a1622] border border-gray-100 dark:border-white/5 rounded-2xl px-6 text-[#0d1b13] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Altura (cm)</label>
              <input
                name="height"
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full h-14 bg-white dark:bg-[#1a1622] border border-gray-100 dark:border-white/5 rounded-2xl px-6 text-[#0d1b13] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
        </main>

        <div className="p-6">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full bg-primary hover:bg-primary/95 h-14 rounded-full text-white font-black text-sm shadow-xl shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            {isSaving ? <span className="material-symbols-outlined animate-spin">progress_activity</span> : 'GUARDAR CAMBIOS'}
          </button>
        </div>
      </div>
    </>
  );
};

export default EditProfile;
