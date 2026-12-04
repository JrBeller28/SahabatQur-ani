import React from 'react';
import { GameMode, PlayerProfile } from '../types/game';
import { 
  BookOpen, 
  Puzzle, 
  Music, 
  BrainCircuit, 
  Calendar, 
  Award, 
  User, 
  Sparkles,
  ArrowRight,
  Shield,
  Star
} from 'lucide-react';
import { audioService } from '../services/audioService';

interface HomeViewProps {
  profile: PlayerProfile;
  onNavigate: (mode: GameMode) => void;
  onOpenParent: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  profile,
  onNavigate,
  onOpenParent,
}) => {
  const menuCards = [
    {
      id: 'SURAH_MAP' as GameMode,
      title: 'Mulai Belajar',
      subtitle: 'Pilih Surah & Dunia Juz Amma',
      icon: '📖',
      color: 'from-emerald-500 to-teal-600',
      badge: 'Utama'
    },
    {
      id: 'COMPLETE_AYAH' as GameMode,
      title: 'Lengkapi Ayat',
      subtitle: 'Tebak kata yang hilang dari ayat',
      icon: '🧩',
      color: 'from-blue-500 to-cyan-600',
      badge: 'Favorit'
    },
    {
      id: 'ARRANGE_AYAH' as GameMode,
      title: 'Susun Ayat',
      subtitle: 'Susun potongan kata sesuai urutan',
      icon: '⚡',
      color: 'from-amber-500 to-orange-600',
      badge: 'Tantangan'
    },
    {
      id: 'LISTENING' as GameMode,
      title: 'Dengarkan Murottal',
      subtitle: 'Dengar bacaan & isi bagian kosong',
      icon: '🎧',
      color: 'from-purple-500 to-indigo-600',
      badge: 'Audio'
    },
    {
      id: 'MEMORIZATION' as GameMode,
      title: 'Hafalan Surah',
      subtitle: 'Metode hafalan bertahap 6 level',
      icon: '🧠',
      color: 'from-pink-500 to-rose-600',
      badge: 'Hafalan'
    },
    {
      id: 'DAILY_CHALLENGE' as GameMode,
      title: 'Tantangan Harian',
      subtitle: 'Misi spesial & bintang tambahan',
      icon: '🎯',
      color: 'from-green-600 to-emerald-700',
      badge: 'Bonus'
    },
    {
      id: 'ACHIEVEMENTS' as GameMode,
      title: 'Penghargaan',
      subtitle: 'Koleksi badge & prestasi anak',
      icon: '🏆',
      color: 'from-violet-600 to-purple-700',
      badge: 'Badge'
    },
    {
      id: 'PARENT_DASHBOARD' as GameMode,
      title: 'Menu Orang Tua',
      subtitle: 'Monitoring & pengaturan belajar',
      icon: '🛡️',
      color: 'from-amber-600 to-yellow-600',
      badge: 'Orang Tua',
      customAction: onOpenParent
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white p-6 sm:p-10 shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-emerald-100">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              <span>Assalamu'alaikum, Sahabat Qurani!</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Yuk, Belajar Al-Qur'an Hari Ini!
            </h2>
            
            <p className="text-emerald-100 text-sm sm:text-base max-w-xl leading-relaxed">
              Mainkan game seru, lengkapi ayat suci, dengarkan murottal merdu, dan kumpulkan bintang sebanyak-banyaknya!
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <button
                onClick={() => { audioService.playClickSound(); onNavigate('SURAH_MAP'); }}
                className="px-6 py-3.5 bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold rounded-2xl shadow-lg hover:scale-105 transition-all flex items-center gap-2"
              >
                <span>Mulai Belajar Sekarang</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Mascot / Avatar Illustration Card */}
          <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-3xl bg-white/15 backdrop-blur-md border border-white/30 flex flex-col items-center justify-center p-6 text-center shadow-2xl relative shrink-0 group">
            <div className="text-7xl sm:text-8xl mb-2 group-hover:scale-110 transition-transform">
              {profile.avatar}
            </div>
            <p className="font-extrabold text-lg text-white truncate max-w-[180px]">{profile.name}</p>
            <span className="text-xs text-emerald-200 font-medium">Level {profile.level} · {profile.stars} ⭐</span>
          </div>
        </div>
      </div>

      {/* Main Menu Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <span>🎮</span> Pilih Petualangan Belajar
          </h3>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">8 Menu Utama Tersedia</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {menuCards.map((card) => (
            <div
              key={card.id}
              onClick={() => {
                audioService.playClickSound();
                if (card.customAction) {
                  card.customAction();
                } else {
                  onNavigate(card.id);
                }
              }}
              className="group relative bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-emerald-300 dark:hover:border-emerald-700 transition-all cursor-pointer flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors" />

              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${card.color} text-white flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform`}>
                    {card.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {card.badge}
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <span>Mainkan</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
