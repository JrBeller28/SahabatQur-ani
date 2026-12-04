import React from 'react';
import { Achievement } from '../types/game';
import { Award, X, Star, CheckCircle2 } from 'lucide-react';
import { audioService } from '../services/audioService';

interface AchievementModalProps {
  isOpen: boolean;
  onClose: () => void;
  achievements: Achievement[];
}

export const AchievementModal: React.FC<AchievementModalProps> = ({
  isOpen,
  onClose,
  achievements
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Koleksi Penghargaan</h3>
              <p className="text-xs text-purple-200">Badge & Prestasi Belajar Al-Qur'an</p>
            </div>
          </div>
          <button
            onClick={() => { audioService.playClickSound(); onClose(); }}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="p-6 max-h-[65vh] overflow-y-auto space-y-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                ach.unlocked
                  ? 'bg-purple-50/60 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800/50'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 opacity-75'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-sm ${
                ach.unlocked ? 'bg-purple-100 dark:bg-purple-900/50' : 'bg-slate-200 dark:bg-slate-700 grayscale'
              }`}>
                {ach.icon}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{ach.title}</h4>
                  {ach.unlocked ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Terbuka
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400">
                      {ach.progress}/{ach.maxProgress}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{ach.description}</p>
                
                {!ach.unlocked && (
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full mt-2.5 overflow-hidden">
                    <div
                      className="bg-purple-600 h-full rounded-full transition-all"
                      style={{ width: `${(ach.progress / ach.maxProgress) * 100}%` }}
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1 bg-amber-100 dark:bg-amber-950/50 px-2.5 py-1.5 rounded-xl border border-amber-200 dark:border-amber-800/50 shrink-0">
                <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                <span className="text-xs font-bold text-amber-800 dark:text-amber-300">+{ach.rewardStars}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
