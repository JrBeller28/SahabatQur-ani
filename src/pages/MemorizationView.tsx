import React, { useState } from 'react';
import { GameMode, PlayerProfile } from '../types/game';
import { SURAH_WORLDS, QURAN_DATABASE } from '../data/quranDatabase';
import { AudioPlayer } from '../components/AudioPlayer';
import { ArrowLeft, BrainCircuit, CheckCircle2, Star, Sparkles } from 'lucide-react';
import { audioService } from '../services/audioService';

interface MemorizationViewProps {
  onNavigate: (mode: GameMode) => void;
  profile: PlayerProfile;
  onUpdateProfile: (updated: PlayerProfile) => void;
}

const MEMORIZATION_LEVELS = [
  { level: 1, title: 'Level 1: Mendengar Ayat Lengkap', desc: 'Dengarkan murottal surah secara utuh tanpa terputus.' },
  { level: 2, title: 'Level 2: Membaca Bersama Audio', desc: 'Baca teks Arab sambil mendengarkan bacaan qari.' },
  { level: 3, title: 'Level 3: Melengkapi 1 Kata', desc: 'Latihan mengisi satu kata kosong di setiap ayat.' },
  { level: 4, title: 'Level 4: Melengkapi Beberapa Kata', desc: 'Tantangan mengisi lebih banyak kata kosong.' },
  { level: 5, title: 'Level 5: Menyusun Urutan Ayat', desc: 'Menyusun potongan ayat sesuai urutan mushaf.' },
  { level: 6, title: 'Level 6: Mengingat Mandiri (Hafalan Penuh)', desc: 'Mengingat surah secara mandiri tanpa pilihan jawaban.' },
];

export const MemorizationView: React.FC<MemorizationViewProps> = ({
  onNavigate,
  profile,
  onUpdateProfile
}) => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [selectedSurah, setSelectedSurah] = useState(SURAH_WORLDS[0]);
  const [completedLevels, setCompletedLevels] = useState<number[]>([1]);

  const handleCompleteLevel = (lvl: number) => {
    audioService.playVictorySound();
    if (!completedLevels.includes(lvl)) {
      setCompletedLevels([...completedLevels, lvl]);
    }
    onUpdateProfile({
      ...profile,
      stars: profile.stars + 10,
      xp: profile.xp + 30
    });
    alert(`Alhamdulillah! Level ${lvl} selesai. Kamu mendapatkan +10 Bintang!`);
  };

  const sampleAyah = QURAN_DATABASE.find(a => a.surahNumber === selectedSurah.id) || QURAN_DATABASE[0];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <button
          onClick={() => { audioService.playClickSound(); onNavigate('HOME'); }}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Menu Utama
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
            <span>🧠</span> Hafalan Surah Bertahap
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Metode 6 Level Hafalan Al-Qur'an untuk Anak</p>
        </div>

        <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 px-3 py-1.5 rounded-2xl">
          <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span className="font-bold text-amber-800 dark:text-amber-300 text-xs">Hafalan</span>
        </div>
      </div>

      {/* Surah Selector */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300">Pilih Surah untuk Dihafal:</h4>
          <p className="text-xs text-slate-500">Saat ini menghafal: <span className="font-bold text-emerald-600">{selectedSurah.name} ({selectedSurah.arabicName})</span></p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SURAH_WORLDS.slice(0, 5).map(w => (
            <button
              key={w.id}
              onClick={() => { audioService.playClickSound(); setSelectedSurah(w); }}
              className={`px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                selectedSurah.id === w.id
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {w.name}
            </button>
          ))}
        </div>
      </div>

      {/* 6 Levels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MEMORIZATION_LEVELS.map((item) => {
          const isDone = completedLevels.includes(item.level);
          const isCurrent = currentLevel === item.level;

          return (
            <div
              key={item.level}
              className={`bg-white dark:bg-slate-900 rounded-3xl p-6 border transition-all flex flex-col justify-between ${
                isCurrent
                  ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-xl'
                  : isDone
                  ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/20'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`w-10 h-10 rounded-2xl flex items-center justify-center font-extrabold text-sm ${
                    isDone ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}>
                    {item.level}
                  </span>
                  {isDone && (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Selesai
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    audioService.playClickSound();
                    setCurrentLevel(item.level);
                  }}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition-colors ${
                    isCurrent
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {isCurrent ? 'Sedang Dipelajari 📖' : 'Pilih Level'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Level Interactive Practice Box */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl p-6 sm:p-10 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <span>✨</span> Sesi Praktik: {selectedSurah.name} (Level {currentLevel})
          </h3>
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
            Surah {selectedSurah.name} ({selectedSurah.arabicName})
          </span>
        </div>

        <div className="flex justify-center">
          <AudioPlayer audioUrl={sampleAyah.audioUrl} title={`Murottal ${selectedSurah.name}`} />
        </div>

        <div className="text-center py-6 px-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
          <p className="font-arabic text-3xl font-bold text-slate-900 dark:text-white" dir="rtl">
            {sampleAyah.arabicText}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 italic">
            "{sampleAyah.translation}"
          </p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-500">Dengarkan dan ikuti bacaan berulang kali sampai lancar dihafal.</p>
          <button
            onClick={() => handleCompleteLevel(currentLevel)}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl shadow-md transition-colors flex items-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" /> Tandai Level Ini Selesai 🌟
          </button>
        </div>
      </div>

    </div>
  );
};
