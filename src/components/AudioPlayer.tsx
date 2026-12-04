import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Music } from 'lucide-react';
import { audioService } from '../services/audioService';

interface AudioPlayerProps {
  audioUrl?: string;
  title?: string;
  autoPlay?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  audioUrl,
  title = "Murottal Al-Qur'an",
  autoPlay = false
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioEl, setAudioEl] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (autoPlay && audioUrl) {
      handlePlay();
    }
    return () => {
      audioService.stopMurottal();
    };
  }, [audioUrl]);

  const handlePlay = () => {
    if (!audioUrl) return;
    if (isPlaying) {
      audioService.stopMurottal();
      setIsPlaying(false);
    } else {
      const el = audioService.playMurottal(audioUrl, () => {
        setIsPlaying(false);
      });
      if (el) {
        setAudioEl(el);
        setIsPlaying(true);
      }
    }
  };

  const handleReplay = () => {
    if (!audioUrl) return;
    audioService.stopMurottal();
    const el = audioService.playMurottal(audioUrl, () => {
      setIsPlaying(false);
    });
    if (el) {
      setAudioEl(el);
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioService.setMuted(nextMuted);
    if (nextMuted && audioEl) {
      audioEl.pause();
      setIsPlaying(false);
    }
  };

  if (!audioUrl) {
    return (
      <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-400 text-xs">
        <Music className="w-4 h-4" /> Audio belum tersedia untuk ayat ini
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 px-4 py-2.5 rounded-2xl shadow-xs">
      <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-sm">
        <Music className="w-5 h-5 animate-bounce" />
      </div>

      <div className="flex-1 min-w-[140px]">
        <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{title}</p>
        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
          {isPlaying ? "Memutar Murottal Qari..." : "Siap Diputar"}
        </p>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={handlePlay}
          className={`p-2.5 rounded-xl text-white transition-all shadow-sm ${
            isPlaying ? 'bg-amber-500 hover:bg-amber-600' : 'bg-emerald-600 hover:bg-emerald-700'
          }`}
          title={isPlaying ? "Jeda" : "Putar Murottal"}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
        </button>

        <button
          onClick={handleReplay}
          className="p-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 transition-colors"
          title="Ulangi"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={toggleMute}
          className="p-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 transition-colors"
          title={isMuted ? "Suara Nyala" : "Suara Mati"}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};
