import React, { useState } from 'react';
import { PlayerProfile } from '../types/game';
import { User, X, Check } from 'lucide-react';
import { audioService } from '../services/audioService';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PlayerProfile;
  onSaveProfile: (profile: PlayerProfile) => void;
}

const AVATAR_OPTIONS = ['👦', '👧', '🧒', '👶', '⭐', '🌙', '📖', '🕌', '💚', '🦁', '🐱', '🚀'];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile
}) => {
  const [name, setName] = useState(profile.name);
  const [selectedAvatar, setSelectedAvatar] = useState(profile.avatar);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    audioService.playCorrectSound();
    onSaveProfile({
      ...profile,
      name: name.trim() || "Sahabat Cilik",
      avatar: selectedAvatar
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        
        <div className="bg-gradient-to-r from-teal-500 to-emerald-600 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Profil Pemain</h3>
              <p className="text-xs text-teal-100">Sesuaikan Nama & Avatar Kamu</p>
            </div>
          </div>
          <button
            onClick={() => { audioService.playClickSound(); onClose(); }}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
              Nama Sahabat
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              className="w-full py-3 px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-none focus:border-emerald-500"
              placeholder="Masukkan nama kamu..."
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
              Pilih Avatar Favorit
            </label>
            <div className="grid grid-cols-4 gap-3">
              {AVATAR_OPTIONS.map((av) => (
                <button
                  type="button"
                  key={av}
                  onClick={() => { audioService.playClickSound(); setSelectedAvatar(av); }}
                  className={`h-14 rounded-2xl text-2xl flex items-center justify-center border-2 transition-all ${
                    selectedAvatar === av
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 scale-105 shadow-md'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-emerald-300'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5" /> Simpan Profil
          </button>
        </form>

      </div>
    </div>
  );
};
