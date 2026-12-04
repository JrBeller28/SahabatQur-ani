import React, { useState, useEffect } from 'react';
import { GameMode, Ayah, PlayerProfile } from '../types/game';
import { QURAN_DATABASE, SURAH_WORLDS } from '../data/quranDatabase';
import { AudioPlayer } from '../components/AudioPlayer';
import { ArrowLeft, Star, CheckCircle2, RefreshCw, Award, Sparkles } from 'lucide-react';
import { audioService } from '../services/audioService';

interface CompleteAyahGameProps {
  selectedSurahId: number;
  onNavigate: (mode: GameMode) => void;
  profile: PlayerProfile;
  onUpdateProfile: (updated: PlayerProfile) => void;
}

export const CompleteAyahGame: React.FC<CompleteAyahGameProps> = ({
  selectedSurahId,
  onNavigate,
  profile,
  onUpdateProfile
}) => {
  const [currentAyahIndex, setCurrentAyahIndex] = useState(0);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [options, setOptions] = useState<string[]>([]);
  const [missingWord, setMissingWord] = useState('');
  const [displayAyahText, setDisplayAyahText] = useState('');
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [scoreEarned, setScoreEarned] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Filter ayahs by selected surah
    const filtered = QURAN_DATABASE.filter(a => a.surahNumber === selectedSurahId);
    if (filtered.length > 0) {
      setAyahs(filtered);
      setupRound(filtered[0]);
    }
  }, [selectedSurahId]);

  const setupRound = (ayah: Ayah) => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    
    // Split arabic text into words
    const words = ayah.arabicText.split(' ');
    if (words.length === 0) return;

    // Pick a random word to hide (prefer longer words if possible)
    const targetIndex = Math.floor(Math.random() * words.length);
    const targetWord = words[targetIndex];
    setMissingWord(targetWord);

    // Replace target word with blank _____
    const maskedWords = [...words];
    maskedWords[targetIndex] = '______';
    setDisplayAyahText(maskedWords.join(' '));

    // Generate options (correct + 2 distractors)
    const allWordsInDb = QURAN_DATABASE.flatMap(a => a.arabicText.split(' '));
    const distractors = allWordsInDb
      .filter(w => w !== targetWord && w.length > 1)
      .sort(() => 0.5 - Math.random())
      .slice(0, 2);

    const generatedOptions = [targetWord, ...distractors].sort(() => 0.5 - Math.random());
    setOptions(generatedOptions);
  };

  const handleAnswer = (ans: string) => {
    if (selectedAnswer !== null) return; // already answered
    setSelectedAnswer(ans);

    const correct = ans === missingWord;
    setIsCorrect(correct);

    if (correct) {
      audioService.playCorrectSound();
      setScoreEarned(prev => prev + 10);
    } else {
      audioService.playWrongSound();
    }
  };

  const handleNext = () => {
    if (currentAyahIndex + 1 < ayahs.length) {
      const nextIndex = currentAyahIndex + 1;
      setCurrentAyahIndex(nextIndex);
      setupRound(ayahs[nextIndex]);
    } else {
      // Finished all ayahs in this surah!
      audioService.playVictorySound();
      setIsFinished(true);
      // Update profile stars & XP
      const addedStars = 15;
      onUpdateProfile({
        ...profile,
        stars: profile.stars + addedStars,
        xp: profile.xp + 50,
        completedAyahsCount: profile.completedAyahsCount + ayahs.length
      });
    }
  };

  const currentAyah = ayahs[currentAyahIndex];
  const currentWorld = SURAH_WORLDS.find(w => w.id === selectedSurahId);

  if (!currentAyah) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h3 className="text-xl font-bold text-slate-700">Memuat data ayat...</h3>
      </div>
    );
  }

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
            <span>🧩</span> Lengkapi Ayat · {currentWorld?.name || currentAyah.surahName}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Ayat {currentAyah.ayahNumber} dari {ayahs.length}</p>
        </div>

        <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-3 py-1.5 rounded-2xl">
          <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span className="font-bold text-amber-800 dark:text-amber-300 text-xs">{scoreEarned} Poin</span>
        </div>
      </div>

      {!isFinished ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl p-6 sm:p-10 space-y-8">
          
          {/* Audio Player for this ayah */}
          <div className="flex justify-center">
            <AudioPlayer audioUrl={currentAyah.audioUrl} title={`Murottal Surah ${currentAyah.surahName} Ayat ${currentAyah.ayahNumber}`} />
          </div>

          {/* Ayah Display Box */}
          <div className="text-center py-8 px-4 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-3xl border border-emerald-100 dark:border-emerald-800/50 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-200/60 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300">
              Surah {currentAyah.surahName} ({currentAyah.arabicName}) · Ayat {currentAyah.ayahNumber}
            </span>

            <p className="font-arabic text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-loose tracking-wide" dir="rtl">
              {displayAyahText}
            </p>

            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl mx-auto italic">
              "{currentAyah.translation}"
            </p>

            <p className="text-[10px] text-slate-400">
              Sumber: {currentAyah.source}
            </p>
          </div>

          {/* Answer Options */}
          <div className="space-y-3">
            <p className="text-center font-bold text-sm text-slate-700 dark:text-slate-300">
              Pilih kata yang tepat untuk melengkapi ayat di atas:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {options.map((opt, idx) => {
                let btnStyle = "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white hover:border-emerald-500 hover:bg-emerald-50/50";
                
                if (selectedAnswer !== null) {
                  if (opt === missingWord) {
                    btnStyle = "bg-emerald-500 text-white border-emerald-600 shadow-lg scale-102";
                  } else if (opt === selectedAnswer && !isCorrect) {
                    btnStyle = "bg-rose-500 text-white border-rose-600";
                  } else {
                    btnStyle = "bg-slate-100 dark:bg-slate-800/50 text-slate-400 border-slate-200 dark:border-slate-700 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedAnswer !== null}
                    onClick={() => handleAnswer(opt)}
                    className={`py-5 px-6 rounded-2xl border-2 font-arabic text-2xl sm:text-3xl font-bold transition-all shadow-sm ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback & Next Button */}
          {selectedAnswer !== null && (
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
                    {isCorrect ? "MasyaAllah! Jawaban kamu benar!" : "Ayo coba lagi!"}
                  </h4>
                  <p className="text-xs opacity-90">
                    {isCorrect ? "Kamu hebat! Lanjutkan ke ayat berikutnya." : `Kata yang benar adalah: ${missingWord}`}
                  </p>
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold rounded-xl shadow-md hover:scale-105 transition-transform"
              >
                {currentAyahIndex + 1 < ayahs.length ? 'Ayat Selanjutnya ➔' : 'Selesaikan Permainan 🏆'}
              </button>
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
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">Alhamdulillah, Luar Biasa!</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Kamu berhasil menyelesaikan seluruh latihan ayat Surah {currentWorld?.name} dengan sangat baik!
            </p>
          </div>

          <div className="flex justify-center gap-6 py-4">
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 px-6 py-4 rounded-2xl">
              <Star className="w-8 h-8 text-amber-500 fill-amber-400 mx-auto mb-1 animate-pulse" />
              <p className="text-2xl font-extrabold text-amber-800 dark:text-amber-300">+15</p>
              <p className="text-xs text-amber-600">Bintang Didapat</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 px-6 py-4 rounded-2xl">
              <Sparkles className="w-8 h-8 text-emerald-600 mx-auto mb-1" />
              <p className="text-2xl font-extrabold text-emerald-800 dark:text-emerald-300">+{scoreEarned}</p>
              <p className="text-xs text-emerald-600">Total Poin</p>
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
