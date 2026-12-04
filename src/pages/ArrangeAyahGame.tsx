import React, { useState, useEffect } from 'react';
import { GameMode, Ayah, PlayerProfile } from '../types/game';
import { QURAN_DATABASE, SURAH_WORLDS } from '../data/quranDatabase';
import { AudioPlayer } from '../components/AudioPlayer';
import { ArrowLeft, Star, RotateCcw, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { audioService } from '../services/audioService';

interface ArrangeAyahGameProps {
  selectedSurahId: number;
  onNavigate: (mode: GameMode) => void;
  profile: PlayerProfile;
  onUpdateProfile: (updated: PlayerProfile) => void;
}

export const ArrangeAyahGame: React.FC<ArrangeAyahGameProps> = ({
  selectedSurahId,
  onNavigate,
  profile,
  onUpdateProfile
}) => {
  const [currentAyahIndex, setCurrentAyahIndex] = useState(0);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [originalWords, setOriginalWords] = useState<string[]>([]);
  const [shuffledWords, setShuffledWords] = useState<{ id: number; text: string }[]>([]);
  const [selectedWords, setSelectedWords] = useState<{ id: number; text: string }[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const filtered = QURAN_DATABASE.filter(a => a.surahNumber === selectedSurahId);
    if (filtered.length > 0) {
      setAyahs(filtered);
      setupRound(filtered[0]);
    }
  }, [selectedSurahId]);

  const setupRound = (ayah: Ayah) => {
    setIsCorrect(null);
    setSelectedWords([]);
    const words = ayah.arabicText.split(' ');
    setOriginalWords(words);

    // Shuffle words with unique IDs
    const indexedWords = words.map((w, idx) => ({ id: idx, text: w }));
    const shuffled = [...indexedWords].sort(() => 0.5 - Math.random());
    setShuffledWords(shuffled);
  };

  const handleSelectWord = (wordObj: { id: number; text: string }) => {
    audioService.playClickSound();
    // Move from shuffled to selected
    setShuffledWords(prev => prev.filter(w => w.id !== wordObj.id));
    setSelectedWords(prev => [...prev, wordObj]);
  };

  const handleRemoveWord = (wordObj: { id: number; text: string }) => {
    audioService.playClickSound();
    // Move from selected back to shuffled
    setSelectedWords(prev => prev.filter(w => w.id !== wordObj.id));
    setShuffledWords(prev => [...prev, wordObj]);
  };

  const handleCheckAnswer = () => {
    const assembledText = selectedWords.map(w => w.text).join(' ');
    const correctText = originalWords.join(' ');
    const correct = assembledText === correctText;

    setIsCorrect(correct);
    if (correct) {
      audioService.playCorrectSound();
    } else {
      audioService.playWrongSound();
    }
  };

  const handleReset = () => {
    audioService.playClickSound();
    if (ayahs[currentAyahIndex]) {
      setupRound(ayahs[currentAyahIndex]);
    }
  };

  const handleNext = () => {
    if (currentAyahIndex + 1 < ayahs.length) {
      const nextIdx = currentAyahIndex + 1;
      setCurrentAyahIndex(nextIdx);
      setupRound(ayahs[nextIdx]);
    } else {
      audioService.playVictorySound();
      setIsFinished(true);
      onUpdateProfile({
        ...profile,
        stars: profile.stars + 20,
        xp: profile.xp + 60,
        completedAyahsCount: profile.completedAyahsCount + ayahs.length
      });
    }
  };

  const currentAyah = ayahs[currentAyahIndex];
  const currentWorld = SURAH_WORLDS.find(w => w.id === selectedSurahId);

  if (!currentAyah) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => { audioService.playClickSound(); onNavigate('SURAH_MAP'); }}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Ganti Surah
        </button>

        <div className="text-center">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
            <span>⚡</span> Susun Ayat · {currentWorld?.name}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Ayat {currentAyah.ayahNumber} dari {ayahs.length}</p>
        </div>

        <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-3 py-1.5 rounded-2xl">
          <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span className="font-bold text-amber-800 dark:text-amber-300 text-xs">Ayat Puzzle</span>
        </div>
      </div>

      {!isFinished ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl p-6 sm:p-10 space-y-8">
          
          <div className="flex justify-center">
            <AudioPlayer audioUrl={currentAyah.audioUrl} title={`Murottal Surah ${currentAyah.surahName} Ayat ${currentAyah.ayahNumber}`} />
          </div>

          <div className="text-center py-6 px-4 bg-amber-50/60 dark:bg-amber-950/30 rounded-3xl border border-amber-100 dark:border-amber-800/50 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-200/60 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300">
              Surah {currentAyah.surahName} · Susunlah potongan kata berikut
            </span>
            <p className="text-sm text-slate-600 dark:text-slate-300 italic">
              "{currentAyah.translation}"
            </p>
          </div>

          {/* Selected Answer Drop Zone */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Susunan Jawaban Kamu:</span>
              <button
                onClick={handleReset}
                className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            <div 
              className="min-h-[100px] p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-wrap items-center justify-center gap-3"
              dir="rtl"
            >
              {selectedWords.length === 0 ? (
                <p className="text-slate-400 dark:text-slate-500 text-sm font-medium" dir="ltr">
                  Ketuk kata-kata di bawah untuk menyusun ayat...
                </p>
              ) : (
                selectedWords.map((word) => (
                  <button
                    key={word.id}
                    onClick={() => handleRemoveWord(word)}
                    className="py-3 px-5 bg-amber-500 hover:bg-amber-600 text-white font-arabic text-2xl font-bold rounded-2xl shadow-sm transition-all hover:scale-105"
                  >
                    {word.text}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Shuffled Bank */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pilihan Kata:</span>
            <div className="p-4 bg-slate-100 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-center gap-3" dir="rtl">
              {shuffledWords.map((word) => (
                <button
                  key={word.id}
                  onClick={() => handleSelectWord(word)}
                  className="py-3 px-5 bg-white dark:bg-slate-700 hover:bg-emerald-50 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-arabic text-2xl font-bold rounded-2xl border border-slate-200 dark:border-slate-600 shadow-xs transition-all hover:scale-105"
                >
                  {word.text}
                </button>
              ))}
            </div>
          </div>

          {/* Check Button */}
          {isCorrect === null && (
            <button
              onClick={handleCheckAnswer}
              disabled={selectedWords.length === 0}
              className={`w-full py-4 font-extrabold rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2 ${
                selectedWords.length > 0
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Periksa Susunan Ayat</span>
              <CheckCircle2 className="w-5 h-5" />
            </button>
          )}

          {/* Feedback & Next */}
          {isCorrect !== null && (
            <div className={`p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300 ${
              isCorrect ? 'bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 text-emerald-900 dark:text-emerald-200' : 'bg-rose-100 dark:bg-rose-950/70 border border-rose-300 text-rose-900 dark:text-rose-200'
            }`}>
              <div className="flex items-center gap-3 text-center sm:text-left">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl text-white shadow-md ${
                  isCorrect ? 'bg-emerald-600' : 'bg-rose-600'
                }`}>
                  {isCorrect ? '🌟' : '💡'}
                </div>
                <div>
                  <h4 className="font-extrabold text-base">
                    {isCorrect ? "MasyaAllah! Susunan ayat benar!" : "Belum tepat, ayo susun kembali!"}
                  </h4>
                  <p className="text-xs opacity-90">
                    {isCorrect ? "Hebat sekali! Urutan kata sudah sesuai mushaf." : "Ketuk tombol Reset untuk mengulang."}
                  </p>
                </div>
              </div>

              {isCorrect ? (
                <button
                  onClick={handleNext}
                  className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold rounded-xl shadow-md hover:scale-105 transition-transform"
                >
                  {currentAyahIndex + 1 < ayahs.length ? 'Ayat Selanjutnya ➔' : 'Selesaikan Permainan 🏆'}
                </button>
              ) : (
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md"
                >
                  Coba Lagi 🔄
                </button>
              )}
            </div>
          )}

        </div>
      ) : (
        /* Victory Finished Screen */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-8 sm:p-12 text-center space-y-6">
          <div className="w-24 h-24 bg-gradient-to-tr from-amber-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto text-5xl shadow-xl animate-bounce">
            🏆
          </div>

          <div className="space-y-2">
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">Alhamdulillah, Hebat Sekali!</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Kamu berhasil menyusun ayat-ayat Surah {currentWorld?.name} dengan benar dan teliti!
            </p>
          </div>

          <div className="flex justify-center gap-6 py-4">
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 px-6 py-4 rounded-2xl">
              <Star className="w-8 h-8 text-amber-500 fill-amber-400 mx-auto mb-1 animate-pulse" />
              <p className="text-2xl font-extrabold text-amber-800 dark:text-amber-300">+20</p>
              <p className="text-xs text-amber-600">Bintang Didapat</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => { audioService.playClickSound(); onNavigate('SURAH_MAP'); }}
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl shadow-lg transition-colors"
            >
              Pilih Surah Lain 📖
            </button>
            <button
              onClick={() => { audioService.playClickSound(); onNavigate('HOME'); }}
              className="w-full sm:w-auto px-8 py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-extrabold rounded-2xl hover:bg-slate-200 transition-colors"
            >
              Kembali ke Menu Utama 🏠
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
