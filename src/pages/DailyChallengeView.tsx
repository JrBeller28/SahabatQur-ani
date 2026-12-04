import React, { useState } from 'react';
import { GameMode, PlayerProfile, DailyChallenge } from '../types/game';
import { DEFAULT_CHALLENGES } from '../services/storageService';
import { ArrowLeft, Star, CheckCircle2, Trophy, Sparkles } from 'lucide-react';
import { audioService } from '../services/audioService';

interface DailyChallengeViewProps {
  onNavigate: (mode: GameMode) => void;
  profile: PlayerProfile;
  onUpdateProfile: (updated: PlayerProfile) => void;
}

export const DailyChallengeView: React.FC<DailyChallengeViewProps> = ({
  onNavigate,
  profile,
  onUpdateProfile
}) => {
  const [challenges, setChallenges] = useState<DailyChallenge[]>(DEFAULT_CHALLENGES);

  const handleClaimReward = (id: string, rewardStars: number) => {
    audioService.playCorrectSound();
    setChallenges(prev => prev.map(c => c.id === id ? { ...c, completed: true } : c));
    onUpdateProfile({
      ...profile,
      stars: profile.stars + rewardStars,
      xp: profile.xp + 25
    });
    alert(`Alhamdulillah! Berhasil mengklaim +${rewardStars} Bintang!`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <button
          onClick={() => { audioService.playClickSound(); onNavigate('HOME'); }}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Menu Utama
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
            <span>🎯</span> Tantangan Harian
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Selesaikan misi hari ini & raih bonus bintang</p>
        </div>

        <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 px-3 py-1.5 rounded-2xl">
          <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span className="font-bold text-amber-800 dark:text-amber-300 text-xs">Misi Spesial</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {challenges.map((ch) => (
          <div
            key={ch.id}
            className={`bg-white dark:bg-slate-900 p-6 rounded-3xl border transition-all flex flex-col sm:flex-row items-center justify-between gap-6 ${
              ch.completed
                ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/20'
                : 'border-slate-200 dark:border-slate-800 shadow-sm'
            }`}
          >
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-green-500 to-emerald-600 text-white flex items-center justify-center text-2xl shadow-md shrink-0">
                🎯
              </div>
              <div>
                <h4 className="font-extrabold text-lg text-slate-900 dark:text-white">{ch.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{ch.description}</p>
                
                <div className="flex items-center gap-3 mt-3">
                  <div className="w-32 bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full transition-all"
                      style={{ width: `${Math.min(100, (ch.progress / ch.target) * 100)}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    {ch.progress}/{ch.target} Selesai
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
              <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/50 px-3 py-1.5 rounded-xl border border-amber-200">
                <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                <span className="text-xs font-bold text-amber-800 dark:text-amber-300">+{ch.rewardStars} Bintang</span>
              </div>

              {ch.completed ? (
                <span className="px-5 py-2.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Selesai
                </span>
              ) : (
                <button
                  onClick={() => handleClaimReward(ch.id, ch.rewardStars)}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all hover:scale-105"
                >
                  Klaim Hadiah 🎁
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
