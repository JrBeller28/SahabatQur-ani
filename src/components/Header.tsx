import React from 'react';
import { PlayerProfile, GameMode } from '../types/game';
import { Volume2, VolumeX, Shield, Award, User, Star, Home, BookOpen } from 'lucide-react';
import { audioService } from '../services/audioService';

interface HeaderProps {
  profile: PlayerProfile;
  currentMode: GameMode;
  onNavigate: (mode: GameMode) => void;
  onOpenParent: () => void;
  onOpenAchievements: () => void;
  onOpenProfile: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  currentMode,
  onNavigate,
  onOpenParent,
  onOpenAchievements,
  onOpenProfile,
  isMuted,
  onToggleMute,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-emerald-100 dark:border-slate-800 shadow-sm px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <div 
          onClick={() => { audioService.playClickSound(); onNavigate('HOME'); }}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <span className="text-2xl">📖</span>
          </div>
          <div>
            <h1 className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
              Sahabat Qurani <span className="text-xs bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.5 rounded-full font-semibold">Kids</span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">Bermain, Belajar & Menghafal</p>
          </div>
        </div>

        {/* Quick Nav in Header (if not on home) */}
        {currentMode !== 'HOME' && (
          <button
            onClick={() => { audioService.playClickSound(); onNavigate('HOME'); }}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs font-semibold hover:bg-emerald-100 transition-colors"
          >
            <Home className="w-4 h-4" /> Menu Utama
          </button>
        )}

        {/* Player Stats & Actions */}
        <div className="flex items-center gap-3">
          
          {/* Stars Pill */}
          <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/50 px-3 py-1.5 rounded-2xl shadow-xs">
            <Star className="w-4 h-4 text-amber-500 fill-amber-400 animate-pulse" />
            <span className="font-bold text-amber-800 dark:text-amber-300 text-sm tabular-nums">{profile.stars}</span>
          </div>

          {/* Level Pill */}
          <div className="hidden sm:flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/50 px-3 py-1.5 rounded-2xl">
            <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="font-bold text-emerald-800 dark:text-emerald-300 text-xs">Lv.{profile.level}</span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={onToggleMute}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            title={isMuted ? "Aktifkan Suara" : "Matikan Suara"}
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-rose-500" /> : <Volume2 className="w-5 h-5 text-emerald-600" />}
          </button>

          {/* Achievements Button */}
          <button
            onClick={() => { audioService.playClickSound(); onOpenAchievements(); }}
            className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/55 transition-colors relative"
            title="Koleksi Penghargaan"
          >
            <Award className="w-5 h-5" />
          </button>

          {/* Profile Button */}
          <button
            onClick={() => { audioService.playClickSound(); onOpenProfile(); }}
            className="flex items-center gap-1.5 p-1.5 pr-3 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200/60 dark:border-teal-800/50 text-teal-800 dark:text-teal-300 hover:bg-teal-100 transition-colors"
            title="Profil Saya"
          >
            <span className="text-xl">{profile.avatar}</span>
            <span className="font-bold text-xs hidden lg:inline">{profile.name}</span>
          </button>

          {/* Parent Dashboard Button */}
          <button
            onClick={() => { audioService.playClickSound(); onOpenParent(); }}
            className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 hover:bg-amber-200 transition-colors"
            title="Menu Orang Tua"
          >
            <Shield className="w-5 h-5" />
          </button>

        </div>

      </div>
    </header>
  );
};
