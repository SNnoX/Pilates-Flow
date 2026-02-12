
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

const CreativeStudio: React.FC = () => {
  const navigate = useNavigate();
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'video' | 'image' | 'edit'>('video');

  const generateVideo = async () => {
    if (!prompt || isGenerating) return;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: `Pilates workout: ${prompt}, high quality, peaceful lighting`,
        config: { resolution: '720p', aspectRatio: '9:16' }
      });
      while (!operation.done) {
        await new Promise(r => setTimeout(r, 10000));
        operation = await ai.operations.getVideosOperation({ operation });
      }
      const link = operation.response?.generatedVideos?.[0]?.video?.uri;
      setVideoUrl(`${link}&key=${process.env.API_KEY}`);
    } catch (e) {
      alert("Error al generar video. Asegúrese de que su clave de API admita Veo.");
    } finally {
      setIsGenerating(false);
    }
  };

  const generateImage = async (size: "1K" | "2K" | "4K" = "1K") => {
    if (!prompt || isGenerating) return;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: `A person doing pilates in a ${prompt} background, photorealistic` }] },
        config: { imageConfig: { aspectRatio: "9:16", imageSize: size } }
      });
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setImageUrl(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (e) {
      alert("Error al generar imagen.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-background-light dark:bg-background-dark pb-20">
      <header className="p-4 flex items-center justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-30">
        <button onClick={() => navigate(-1)} className="p-2 bg-white dark:bg-[#1a2e23] rounded-full shadow-sm">
          <span className="material-symbols-outlined text-[#0d1b13] dark:text-white">arrow_back</span>
        </button>
        <h2 className="font-bold text-lg dark:text-white">Estudio Creativo IA</h2>
        <button onClick={() => navigate('/dashboard')} className="p-2 bg-primary/10 rounded-full text-primary">
          <span className="material-symbols-outlined fill-1">home</span>
        </button>
      </header>

      <div className="flex gap-4 px-4 mb-4 mt-2">
        <button
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${activeTab === 'video' ? 'bg-primary text-black' : 'bg-gray-100 dark:bg-[#1a2e23] text-gray-400'}`}
        >
          VÍDEO VEO
        </button>
        <button
          onClick={() => setActiveTab('image')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${activeTab === 'image' ? 'bg-primary text-black' : 'bg-gray-100 dark:bg-[#1a2e23] text-gray-400'}`}
        >
          IMAGEN 4K
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4">
        <div className="bg-white dark:bg-[#1a2e23] p-6 rounded-3xl shadow-sm space-y-4">
          <p className="text-sm font-bold dark:text-white">Describe tu escena:</p>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full bg-gray-50 dark:bg-black/20 border-none rounded-2xl p-4 text-sm focus:ring-primary dark:text-white"
            rows={3}
            placeholder={activeTab === 'video' ? "Ej: Yoga en la playa al atardecer..." : "Ej: Bosque zen minimalista..."}
          />

          <button
            disabled={isGenerating}
            onClick={activeTab === 'video' ? generateVideo : () => generateImage("1K")}
            className="w-full bg-black dark:bg-primary py-4 rounded-2xl text-white dark:text-black font-bold disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <><span className="animate-spin material-symbols-outlined">progress_activity</span> Creando...</>
            ) : (
              <><span className="material-symbols-outlined">auto_awesome</span> Generar Ahora</>
            )}
          </button>
        </div>

        <div className="mt-8 mb-10 flex justify-center">
          {videoUrl && activeTab === 'video' && (
            <video src={videoUrl} controls className="w-full rounded-3xl shadow-2xl aspect-[9/16] bg-black" />
          )}
          {imageUrl && activeTab === 'image' && (
            <img src={imageUrl} alt="AI Generated" className="w-full rounded-3xl shadow-2xl aspect-[9/16] object-cover" />
          )}
          {!videoUrl && !imageUrl && !isGenerating && (
            <div className="w-full aspect-[9/16] border-2 border-dashed border-gray-200 dark:border-white/10 rounded-3xl flex flex-col items-center justify-center text-gray-400 gap-2">
              <span className="material-symbols-outlined !text-4xl">movie_edit</span>
              <p className="text-xs">Tu creación aparecerá aquí</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreativeStudio;
