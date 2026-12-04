import React from 'react';
import { GameMode, SurahWorld } from '../types/game';
import { SURAH_WORLDS } from '../data/quranDatabase';
import { ArrowLeft, BookOpen, Star, Play, Lock, CheckCircle2 } from 'lucide-react';
import { audioService } from '../services/audioService';

interface SurahMapViewProps {
  onNavigate: (mode: GameMode) => void;
  onSelectSurah: (surahId: number) => void;
}

export const SurahMapView: React.FC<SurahMapViewProps> = ({
  onNavigate,
  onSelectSurah
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => { audioService.playClickSound(); onNavigate('HOME'); }}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Menu
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Peta Pembelajaran Surah</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Pilih surah Juz Amma pilihan untuk mulai berlatih</p>
        </div>

        <div className="w-24" /> {/* Spacer */}
      </div>

      {/* Surah Worlds Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SURAH_WORLDS.map((world) => (
          <div
            key={world.id}
            className={`relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all p-6 flex flex-col justify-between overflow-hidden group ${
              !world.unlocked ? 'opacity-80' : ''
            }`}
          >
            <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-tr ${world.themeColor} opacity-10 rounded-full blur-2xl group-hover:opacity-25 transition-opacity`} />

            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  Surah ke-{world.id}
                </span>
                {world.unlocked ? (
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1 rounded-full">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {world.starsEarned}/{world.maxStars}
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                    <Lock className="w-3.5 h-3.5" /> Terkunci
                  </span>
                )}
              </div>

              <div className="text-center py-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="font-arabic text-3xl font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                  {world.arabicName}
                </p>
                <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">
                  {world.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {world.numberOfAyahs} Ayat · Juz Amma
                </p>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-center">
                {world.description}
              </p>
            </div>

            <div className="relative z-10 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
              {world.unlocked ? (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      audioService.playClickSound();
                      onSelectSurah(world.id);
                      onNavigate('COMPLETE_AYAH');
                    }}
                    className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center justify-center gap-1"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" /> Lengkapi
                  </button>
                  <button
                    onClick={() => {
                      audioService.playClickSound();
                      onSelectSurah(world.id);
                      onNavigate('ARRANGE_AYAH');
                    }}
                    className="py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center justify-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Susun
                  </button>
                </div>
              ) : (
                <button
                  disabled
                  className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-4 h-4" /> Selesaikan Surah Sebelumnya
                </button>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
