import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { WorkoutDetail } from '../types';
import { userService } from '../services/userService';
import { exerciseService } from '../services/exerciseService';

const WorkoutSession: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>(); // 'id' corresponds to 'day' number here
  const [workout, setWorkout] = useState<WorkoutDetail | null>(null);

  // Player State
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [showSpeedSelector, setShowSpeedSelector] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [lastVolume, setLastVolume] = useState(1);
  const [isFinished, setIsFinished] = useState(false);

  // Initialize
  useEffect(() => {
    // Reset Player State on Route Change
    setDuration(0);
    setCurrentTime(0);
    setCurrentTime(0);
    setIsPlaying(false);
    setIsFinished(false);
    setShowControls(true);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }

    const status = userService.getJourneyStatus();
    if (id && status) {
      const dayNum = parseInt(id);
      const generated = exerciseService.generateWorkout(dayNum, status.level as any);
      setWorkout(generated);
    }
  }, [id]);

  // Handle Metadata Loaded
  const onLoadedMetadata = () => {
    if (id) {
      const savedTime = localStorage.getItem(`workout_progress_${id}`);
      if (savedTime && videoRef.current) {
        // Only restore if valid time
        const time = parseFloat(savedTime);
        if (isFinite(time) && time > 0) {
          videoRef.current.currentTime = time;
        }
      }
    }
    if (videoRef.current && isFinite(videoRef.current.duration)) {
      setDuration(videoRef.current.duration);
    }
  };

  // Handle Duration Change (More robust than LoadedMetadata)
  const handleDurationChange = () => {
    if (videoRef.current && isFinite(videoRef.current.duration)) {
      setDuration(videoRef.current.duration);
    }
  };

  // Handle Time Update
  const onTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      // Continuous Sync: Update duration if it differs from state (e.g., initial load mismatch) with tolerance
      if (Math.abs(duration - videoRef.current.duration) > 1 && isFinite(videoRef.current.duration) && videoRef.current.duration > 0) {
        setDuration(videoRef.current.duration);
      }
    }
  };

  // Handle Video End
  const onEnded = () => {
    setIsPlaying(false);

    // Execute completion logic
    if (id) {
      localStorage.removeItem(`workout_progress_${id}`);
      const dayNum = parseInt(id);

      const durationInMinutes = duration ? Math.ceil(duration / 60) : 15;

      userService.completeJourneyDay(dayNum);
      userService.registerWorkoutCompletion(
        dayNum,
        durationInMinutes,
        workout?.focus_type || 'core',
        workout?.level || 'Iniciante'
      );
    }

    // Show completion screen
    setIsFinished(true);
  };

  // Play/Pause Toggle
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        if (id) {
          localStorage.setItem(`workout_progress_${id}`, videoRef.current.currentTime.toString());
        }
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Seek
  const seek = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(Math.max(seconds, 0), duration);
    }
  };

  const seekRelative = (seconds: number) => {
    if (videoRef.current) {
      seek(videoRef.current.currentTime + seconds);
    }
  };

  // Fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  // Speed Control
  const changeSpeed = (speed: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
      setPlaybackSpeed(speed);
      setShowSpeedSelector(false);
    }
  };

  // Volume Control
  const handleVolumeChange = (newVolume: number) => {
    const clampedVolume = Math.min(Math.max(newVolume, 0), 1);
    if (videoRef.current) {
      videoRef.current.volume = clampedVolume;
      videoRef.current.muted = clampedVolume === 0;
    }
    setVolume(clampedVolume);
    setIsMuted(clampedVolume === 0);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      if (isMuted) {
        videoRef.current.muted = false;
        videoRef.current.volume = lastVolume || 1;
        setVolume(lastVolume || 1);
        setIsMuted(false);
      } else {
        setLastVolume(volume);
        videoRef.current.muted = true;
        videoRef.current.volume = 0;
        setVolume(0);
        setIsMuted(true);
      }
    }
  };

  // Controls Visibility Logic
  const resetControlsTimeout = useCallback(() => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
        setShowSpeedSelector(false);
        setShowSettings(false);
      }, 3000);
    }
  }, [isPlaying]);

  useEffect(() => {
    // Save on unmount or beforeunload
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (videoRef.current && id) {
        localStorage.setItem(`workout_progress_${id}`, videoRef.current.currentTime.toString());
      }
      e.preventDefault();
      e.returnValue = "¿Estás seguro de que deseas salir? El progreso del video se guardará, pero la página se cerrará.";
      return e.returnValue;
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      if (videoRef.current && id) {
        localStorage.setItem(`workout_progress_${id}`, videoRef.current.currentTime.toString());
      }
      window.removeEventListener('beforeunload', handleBeforeUnload);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [id, resetControlsTimeout]);

  const handleInteraction = () => {
    resetControlsTimeout();
  };

  const formatTime = (seconds: number) => {
    if (!seconds || !isFinite(seconds)) return "00:00";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) {
      return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (!workout) return <div className="bg-black h-screen w-full"></div>;

  if (isFinished) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark p-6 text-center animate-in fade-in duration-500">
        <div className="size-32 bg-primary rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(184,130,255,0.6)] mb-8">
          <span className="material-symbols-outlined text-6xl text-black">celebration</span>
        </div>
        <h1 className="text-4xl font-black text-[#0d1b13] dark:text-white mb-2">¡Entrenamiento Completado! 🎉</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8 font-bold">Completaste el entrenamiento de hoy.</p>

        <div className="w-full max-w-sm flex flex-col gap-3">
          <button
            onClick={() => navigate('/plan')}
            className="w-full py-4 bg-[#0d1b13] dark:bg-white dark:text-[#0d1b13] text-white rounded-[2rem] font-black text-lg shadow-xl active:scale-95 transition-transform"
          >
            FINALIZAR
          </button>

          <button
            onClick={() => {
              // Reset State
              if (videoRef.current) {
                videoRef.current.currentTime = 0;
              }
              setCurrentTime(0); // Immediately update state to unmount completion screen
              if (id) {
                localStorage.removeItem(`workout_progress_${id}`);
              }
              setIsFinished(false); // Hide completion screen
              setIsPlaying(true);
              // Small timeout to ensure video element is back in DOM before playing
              setTimeout(() => {
                if (videoRef.current) videoRef.current.play();
              }, 100);
            }}
            className="w-full py-4 bg-transparent border-2 border-[#0d1b13]/20 dark:border-white/20 text-[#0d1b13] dark:text-white rounded-[2rem] font-black text-lg active:scale-95 transition-transform"
          >
            REINICIAR CLASE
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative h-screen w-full bg-black overflow-hidden group select-none"
      onMouseMove={handleInteraction}
      onTouchStart={handleInteraction}
      onClick={handleInteraction}
    >
      <video
        ref={videoRef}
        src={workout.video_url}
        className="w-full h-full object-contain"
        playsInline
        preload="auto"
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onDurationChange={handleDurationChange}
        onLoadedData={handleDurationChange}
        onCanPlay={handleDurationChange}
        onEnded={onEnded}
        onError={(e) => {
          console.error("Video Error:", e);
          // Optional: Display user friendly error? 
          // For now, let's just ensure controls don't break.
          // Maybe set duration to 0 to prevent completion?
        }}
        poster={workout.image || exerciseService.getExerciseImage(workout.exercises[0]?.category)}
      />

      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 flex flex-col justify-between ${showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Header */}
        <div className="p-6 pt-8 flex items-start justify-between bg-gradient-to-b from-black/80 to-transparent">
          <button onClick={() => navigate(-1)} className="size-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
            <span className="material-symbols-outlined text-white">keyboard_arrow_down</span>
          </button>

          <div className="text-center flex-1 px-4">
            <h2 className="text-white font-black text-lg drop-shadow-md">{workout.title}</h2>
            {workout.instructor && (
              <p className="text-white/80 text-xs font-medium">Instructor: {workout.instructor}</p>
            )}
          </div>

          <button className="size-10 flex items-center justify-center">
            <span className="material-symbols-outlined text-white/90">cast</span>
          </button>
        </div>

        {/* Center Controls */}
        <div className="absolute inset-0 flex items-center justify-center gap-12 pointer-events-none">
          <button
            onClick={(e) => { e.stopPropagation(); seekRelative(-10); }}
            className="pointer-events-auto size-14 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-sm transition-all text-white active:scale-90"
          >
            <span className="material-symbols-outlined text-3xl">replay_10</span>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); togglePlay(); }}
            className="pointer-events-auto size-20 flex items-center justify-center rounded-full bg-primary/90 hover:bg-primary shadow-[0_0_30px_rgba(184,130,255,0.4)] transition-all text-white active:scale-95"
          >
            <span className="material-symbols-outlined text-5xl filled">{isPlaying ? 'pause' : 'play_arrow'}</span>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); seekRelative(10); }}
            className="pointer-events-auto size-14 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-sm transition-all text-white active:scale-90"
          >
            <span className="material-symbols-outlined text-3xl">forward_10</span>
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="p-6 pb-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent space-y-4">

          {/* Progress Bar */}
          <div className="flex items-center gap-4 text-xs font-bold text-white/80">
            <span className="w-10 text-right">{formatTime(currentTime)}</span>
            <div className="flex-1 relative h-10 flex items-center group/slider">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={(e) => seek(parseFloat(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-primary absolute top-0 left-0"
                  style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                ></div>
              </div>
              <div
                className="size-3 bg-white rounded-full absolute pointer-events-none shadow-md transition-transform group-hover/slider:scale-150"
                style={{ left: `${duration > 0 ? (currentTime / duration) * 100 : 0}%`, transform: 'translateX(-50%)' }}
              ></div>
            </div>
            <span className="w-10">{formatTime(duration)}</span>
          </div>

          {/* Bottom Controls */}
          <div className="flex items-center justify-between px-2">

            {/* Speed */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setShowSpeedSelector(!showSpeedSelector); setShowSettings(false); }}
                className="text-white/90 font-bold text-sm flex items-center gap-1 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
              >
                {playbackSpeed}x
              </button>

              {showSpeedSelector && (
                <div className="absolute bottom-full mb-2 left-0 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-2 min-w-[80px] flex flex-col gap-1 shadow-xl animate-in fade-in slide-in-from-bottom-2">
                  {[0.5, 0.75, 1.0, 1.25, 1.5, 2.0].map(speed => (
                    <button
                      key={speed}
                      onClick={(e) => { e.stopPropagation(); changeSpeed(speed); }}
                      className={`py-2 px-3 rounded-xl text-xs font-bold text-left transition-colors ${playbackSpeed === speed ? 'bg-primary text-white' : 'text-gray-300 hover:bg-white/10'}`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2 group/volume relative">
              <button
                onClick={(e) => { e.stopPropagation(); toggleMute(); }}
                className="p-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              >
                <span className="material-symbols-outlined text-xl">
                  {isMuted || volume === 0 ? 'volume_off' : volume < 0.5 ? 'volume_down' : 'volume_up'}
                </span>
              </button>

              <div className="w-0 overflow-hidden group-hover/volume:w-24 group-active/volume:w-24 focus-within:w-24 transition-all duration-300 ease-out flex items-center">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => { e.stopPropagation(); handleVolumeChange(parseFloat(e.target.value)); }}
                  className="w-20 h-1 bg-white/30 rounded-lg cursor-pointer accent-white hover:accent-primary"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Captions */}
              <button
                onClick={(e) => { e.stopPropagation(); setCaptionsEnabled(!captionsEnabled); }}
                className={`flex items-center gap-1 p-2 rounded-lg transition-colors ${captionsEnabled ? 'text-white bg-white/10' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
              >
                <span className="material-symbols-outlined text-xl">closed_caption</span>
              </button>

              {/* Settings */}
              <div className="relative">
                <button
                  onClick={(e) => { e.stopPropagation(); setShowSettings(!showSettings); setShowSpeedSelector(false); }}
                  className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">settings</span>
                </button>

                {showSettings && (
                  <div className="absolute bottom-full mb-2 right-0 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 min-w-[200px] shadow-xl animate-in fade-in slide-in-from-bottom-2">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Calidad</p>
                    <div className="space-y-1">
                      {['Auto', '1080p', '720p', '480p'].map(quality => (
                        <button key={quality} className="w-full py-2 px-3 rounded-xl text-xs font-bold text-left text-gray-300 hover:bg-white/10 hover:text-white transition-colors flex justify-between">
                          {quality}
                          {quality === 'Auto' && <span className="material-symbols-outlined text-xs text-primary">check</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Fullscreen */}
              <button
                onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
                className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                <span className="material-symbols-outlined text-xl">fullscreen</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default WorkoutSession;
