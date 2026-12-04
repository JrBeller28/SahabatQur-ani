import React, { useState, useEffect } from 'react';
import { GameMode, Ayah, PlayerProfile } from '../types/game';
import { QURAN_DATABASE } from '../data/quranDatabase';
import { AudioPlayer } from '../components/AudioPlayer';
import { ArrowLeft, Star, Volume2, CheckCircle2 } from 'lucide-react';
import { audioService } from '../services/audioService';

interface ListeningGameProps {
  onNavigate: (mode: GameMode) => void;
  profile: PlayerProfile;
  onUpdateProfile: (updated: PlayerProfile) => void;
}

export const ListeningGame: React.FC<ListeningGameProps> = ({
  onNavigate,
  profile,
  onUpdateProfile
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [targetAyah, setTargetAyah] = useState<Ayah>(QURAN_DATABASE[0]);
  const [options, setOptions] = useState<string[]>([]);
  const [missingWord, setMissingWord] = useState('');
  const [maskedText, setMaskedText] = useState('');
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    loadAyah(0);
  }, []);

  const loadAyah = (index: number) => {
    const ayah = QURAN_DATABASE[index % QURAN_DATABASE.length];
    setTargetAyah(ayah);
    setSelectedAnswer(null);
    setIsCorrect(null);

    const words = ayah.arabicText.split(' ');
    const targetIdx = Math.floor(Math.random() * words.length);
    const word = words[targetIdx];
    setMissingWord(word);

    const masked = [...words];
    masked[targetIdx] = '______';
    setMaskedText(masked.join(' '));

    const allWords = QURAN_DATABASE.flatMap(a => a.arabicText.split(' '));
    const distractors = allWords.filter(w => w !== word && w.length > 1).sort(() => 0.5 - Math.random()).slice(0, 2);
    setOptions([word, ...distractors].sort(() => 0.5 - Math.random()));
  };

  const handleAnswer = (ans: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(ans);
    const correct = ans === missingWord;
    setIsCorrect(correct);
    if (correct) {
      audioService.playCorrectSound();
      onUpdateProfile({
        ...profile,
        stars: profile.stars + 5,
        xp: profile.xp + 15
      });
    } else {
      audioService.playWrongSound();
    }
  };

  const handleNext = () => {
    const nextIdx = currentIndex + 1;
    setCurrentIndex(nextIdx);
    loadAyah(nextIdx);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={() => { audioService.playClickSound(); onNavigate('HOME'); }}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Menu Utama
        </button>

        <div className="text-center">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
            <span>🎧</span> Dengarkan Murottal & Lengkapi
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Dengarkan bacaan qari lalu pilih kata yang tepat</p>
        </div>

        <div className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 px-3 py-1.5 rounded-2xl">
          <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span className="font-bold text-amber-800 dark:text-amber-300 text-xs">Audio Mode</span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl p-6 sm:p-10 space-y-8">
        
        <div className="flex justify-center">
          <AudioPlayer audioUrl={targetAyah.audioUrl} title={`Murottal ${targetAyah.surahName} Ayat ${targetAyah.ayahNumber}`} autoPlay={true} />
        </div>

        <div className="text-center py-8 px-4 bg-purple-50/60 dark:bg-purple-950/30 rounded-3xl border border-purple-100 dark:border-purple-800/50 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-200/60 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300">
            Surah {targetAyah.surahName} · Ayat {targetAyah.ayahNumber}
          </span>

          <p className="font-arabic text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-loose tracking-wide" dir="rtl">
            {maskedText}
          </p>

          <p className="text-sm text-slate-600 dark:text-slate-300 italic">
            "{targetAyah.translation}"
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-center font-bold text-sm text-slate-700 dark:text-slate-300">
            Kata apa yang baru saja dibacakan di bagian kosong?
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {options.map((opt, idx) => {
              let btnStyle = "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white hover:border-purple-500";
              if (selectedAnswer !== null) {
                if (opt === missingWord) btnStyle = "bg-emerald-500 text-white border-emerald-600";
                else if (opt === selectedAnswer && !isCorrect) btnStyle = "bg-rose-500 text-white border-rose-600";
                else btnStyle = "opacity-60 bg-slate-100 dark:bg-slate-800 text-slate-400";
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

        {selectedAnswer !== null && (
          <div className={`p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in duration-300 ${
            isCorrect ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200' : 'bg-rose-100 dark:bg-rose-950/70 text-rose-900 dark:text-rose-200'
          }`}>
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl text-white ${isCorrect ? 'bg-emerald-600' : 'bg-rose-600'}`}>
                {isCorrect ? '🌟' : '💡'}
              </div>
              <div>
                <h4 className="font-extrabold text-base">{isCorrect ? "MasyaAllah, Pendengaran Tajam!" : "Coba dengarkan lagi murottalnya!"}</h4>
                <p className="text-xs opacity-90">{isCorrect ? "+5 Bintang ditambahkan!" : `Jawaban benar: ${missingWord}`}</p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="px-8 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold rounded-xl shadow-md"
            >
              Ayat Berikutnya ➔
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
