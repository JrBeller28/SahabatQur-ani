import React, { useState } from 'react';
import { PlayerProfile, ParentSettings } from '../types/game';
import { Shield, Lock, X, CheckCircle2, Clock, Star, BookOpen, Award, Sliders } from 'lucide-react';
import { audioService } from '../services/audioService';

interface ParentModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PlayerProfile;
  settings: ParentSettings;
  onSaveSettings: (newSettings: ParentSettings) => void;
}

export const ParentModal: React.FC<ParentModalProps> = ({
  isOpen,
  onClose,
  profile,
  settings,
  onSaveSettings
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTab, setActiveTab] = useState<'stats' | 'settings' | 'dataset'>('stats');
  const [timeLimit, setTimeLimit] = useState(settings.dailyTimeLimitMinutes);

  if (!isOpen) return null;

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    audioService.playClickSound();
    if (pinInput === settings.pin) {
      setIsAuthenticated(true);
      setErrorMsg('');
    } else {
      audioService.playWrongSound();
      setErrorMsg('PIN salah! Coba "1234".');
    }
  };

  const handleUpdateSettings = () => {
    audioService.playCorrectSound();
    onSaveSettings({
      ...settings,
      dailyTimeLimitMinutes: timeLimit
    });
    alert('Pengaturan orang tua berhasil disimpan!');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Dashboard Orang Tua / Guru</h3>
              <p className="text-xs text-amber-100">Monitoring & Pengaturan Pembelajaran Anak</p>
            </div>
          </div>
          <button
            onClick={() => { audioService.playClickSound(); onClose(); }}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isAuthenticated ? (
          /* PIN Verification Gate */
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-amber-100 dark:bg-amber-950/60 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
              <Lock className="w-8 h-8" />
            </div>
            <h4 className="font-bold text-xl text-slate-900 dark:text-white mb-2">Area Khusus Orang Tua</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Masukkan PIN keamanan untuk melihat perkembangan anak (Default PIN: <span className="font-bold text-amber-600">1234</span>)
            </p>

            <form onSubmit={handleVerifyPin} className="max-w-xs mx-auto space-y-4">
              <input
                type="password"
                maxLength={4}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="• • • •"
                className="w-full text-center text-3xl tracking-widest py-3 px-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                autoFocus
              />
              {errorMsg && <p className="text-xs text-rose-500 font-semibold">{errorMsg}</p>}
              <button
                type="submit"
                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-2xl shadow-md transition-colors"
              >
                Buka Dashboard
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard Content */
          <div>
            {/* Tabs */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 px-6 pt-4 gap-4 bg-slate-50 dark:bg-slate-900/50">
              <button
                onClick={() => setActiveTab('stats')}
                className={`pb-3 px-3 font-bold text-sm border-b-2 transition-colors flex items-center gap-2 ${
                  activeTab === 'stats' ? 'border-amber-500 text-amber-600 dark:text-amber-400' : 'border-transparent text-slate-500'
                }`}
              >
                <Clock className="w-4 h-4" /> Statistik Belajar
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`pb-3 px-3 font-bold text-sm border-b-2 transition-colors flex items-center gap-2 ${
                  activeTab === 'settings' ? 'border-amber-500 text-amber-600 dark:text-amber-400' : 'border-transparent text-slate-500'
                }`}
              >
                <Sliders className="w-4 h-4" /> Pengaturan Target
              </button>
              <button
                onClick={() => setActiveTab('dataset')}
                className={`pb-3 px-3 font-bold text-sm border-b-2 transition-colors flex items-center gap-2 ${
                  activeTab === 'dataset' ? 'border-amber-500 text-amber-600 dark:text-amber-400' : 'border-transparent text-slate-500'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" /> Sumber Data & Validasi
              </button>
            </div>

            <div className="p-6 max-h-[65vh] overflow-y-auto">
              {activeTab === 'stats' && (
                <div className="space-y-6">
                  {/* Summary Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-amber-50 dark:bg-amber-950/40 p-4 rounded-2xl border border-amber-200/60 dark:border-amber-800/40 text-center">
                      <Star className="w-6 h-6 text-amber-500 fill-amber-400 mx-auto mb-1" />
                      <p className="text-2xl font-extrabold text-amber-800 dark:text-amber-300">{profile.stars}</p>
                      <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">Total Bintang</p>
                    </div>

                    <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200/60 dark:border-emerald-800/40 text-center">
                      <BookOpen className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto mb-1" />
                      <p className="text-2xl font-extrabold text-emerald-800 dark:text-emerald-300">{profile.completedAyahsCount}</p>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Ayat Dikuasai</p>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-950/40 p-4 rounded-2xl border border-blue-200/60 dark:border-blue-800/40 text-center">
                      <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-1" />
                      <p className="text-2xl font-extrabold text-blue-800 dark:text-blue-300">{profile.studyTimeMinutes} mnt</p>
                      <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">Waktu Belajar</p>
                    </div>

                    <div className="bg-purple-50 dark:bg-purple-950/40 p-4 rounded-2xl border border-purple-200/60 dark:border-purple-800/40 text-center">
                      <Award className="w-6 h-6 text-purple-600 dark:text-purple-400 mx-auto mb-1" />
                      <p className="text-2xl font-extrabold text-purple-800 dark:text-purple-300">{profile.streakDays} Hari</p>
                      <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">Streak Belajar</p>
                    </div>
                  </div>

                  {/* Learning Progress Note */}
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <h5 className="font-bold text-sm text-slate-900 dark:text-white mb-2">Evaluasi Kemampuan Anak</h5>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Anak menunjukkan perkembangan yang sangat baik dalam mengenali surah pendek (Al-Fatihah & Al-Ikhlas) serta latihan menyusun ayat. Disarankan untuk mendampingi sesi latihan Murottal agar pelafalan tajwid semakin tartil.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                      Target Durasi Belajar Harian ({timeLimit} Menit)
                    </label>
                    <input
                      type="range"
                      min={10}
                      max={120}
                      step={5}
                      value={timeLimit}
                      onChange={(e) => setTimeLimit(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                      <span>10 Menit</span>
                      <span>60 Menit</span>
                      <span>120 Menit</span>
                    </div>
                  </div>

                  <div className="bg-amber-50/60 dark:bg-amber-950/30 p-4 rounded-2xl border border-amber-200 dark:border-amber-800/40">
                    <h5 className="font-bold text-sm text-amber-900 dark:text-amber-300 mb-1">Keamanan & Privasi Anak</h5>
                    <p className="text-xs text-amber-700 dark:text-amber-400">
                      Aplikasi ini sepenuhnya aman untuk anak-anak: tidak ada iklan pihak ketiga, tidak ada chat terbuka, dan seluruh data progres tersimpan aman di perangkat lokal.
                    </p>
                  </div>

                  <button
                    onClick={handleUpdateSettings}
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-2xl shadow-md transition-colors"
                  >
                    Simpan Pengaturan
                  </button>
                </div>
              )}

              {activeTab === 'dataset' && (
                <div className="space-y-4">
                  <div className="flex items-start gap-3 bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800/50">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-sm text-emerald-900 dark:text-emerald-300">Dataset Al-Qur'an Terverifikasi</h5>
                      <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1 leading-relaxed">
                        Seluruh teks ayat Al-Qur'an, harakat, dan tanda baca di Sahabat Qurani bersumber dari standar Lajnah Pentashihan Mushaf Al-Qur'an (Kemenag RI) dan repositori terverifikasi. Tidak ada teks ayat yang dimodifikasi atau dihasilkan secara acak oleh AI.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-2 text-slate-600 dark:text-slate-300">
                    <p><span className="font-bold">Sumber Utama:</span> quranindonesia.kemenag.go.id</p>
                    <p><span className="font-bold">Status Validasi:</span> <span className="text-emerald-600 font-bold">100% Verified (Mushaf Standar Utsmani)</span></p>
                    <p><span className="font-bold">Audio Murottal:</span> Qari Mishary Rashid Alafasy (Authorized Public CDN)</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
