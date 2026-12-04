import React, { useState, useEffect } from 'react';
import { GameMode, PlayerProfile, Achievement, ParentSettings } from './types/game';
import { storageService } from './services/storageService';
import { audioService } from './services/audioService';

import { Header } from './components/Header';
import { ParentModal } from './components/ParentModal';
import { AchievementModal } from './components/AchievementModal';
import { ProfileModal } from './components/ProfileModal';

import { HomeView } from './pages/HomeView';
import { SurahMapView } from './pages/SurahMapView';
import { CompleteAyahGame } from './pages/CompleteAyahGame';
import { ArrangeAyahGame } from './pages/ArrangeAyahGame';
import { ListeningGame } from './pages/ListeningGame';
import { MemorizationView } from './pages/MemorizationView';
import { DailyChallengeView } from './pages/DailyChallengeView';

export default function App() {
  const [currentMode, setCurrentMode] = useState<GameMode>('HOME');
  const [selectedSurahId, setSelectedSurahId] = useState<number>(1);

  const [profile, setProfile] = useState<PlayerProfile>(storageService.getProfile());
  const [achievements, setAchievements] = useState<Achievement[]>(storageService.getAchievements());
  const [settings, setSettings] = useState<ParentSettings>(storageService.getSettings());

  const [isParentOpen, setIsParentOpen] = useState(false);
  const [isAchievementOpen, setIsAchievementOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    storageService.saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    storageService.saveAchievements(achievements);
  }, [achievements]);

  useEffect(() => {
    storageService.saveSettings(settings);
  }, [settings]);

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    audioService.setMuted(next);
  };

  const handleUpdateProfile = (updated: PlayerProfile) => {
    setProfile(updated);
  };

  const handleSaveSettings = (newSettings: ParentSettings) => {
    setSettings(newSettings);
  };

  return (
    <div className="min-h-screen bg-[#f0fdf4] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Header */}
      <Header
        profile={profile}
        currentMode={currentMode}
        onNavigate={(mode) => setCurrentMode(mode)}
        onOpenParent={() => setIsParentOpen(true)}
        onOpenAchievements={() => setIsAchievementOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Main Content Body */}
      <main className="flex-1 pb-16">
        {currentMode === 'HOME' && (
          <HomeView
            profile={profile}
            onNavigate={(mode) => setCurrentMode(mode)}
            onOpenParent={() => setIsParentOpen(true)}
          />
        )}

        {currentMode === 'SURAH_MAP' && (
          <SurahMapView
            onNavigate={(mode) => setCurrentMode(mode)}
            onSelectSurah={(surahId) => setSelectedSurahId(surahId)}
          />
        )}

        {currentMode === 'COMPLETE_AYAH' && (
          <CompleteAyahGame
            selectedSurahId={selectedSurahId}
            onNavigate={(mode) => setCurrentMode(mode)}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {currentMode === 'ARRANGE_AYAH' && (
          <ArrangeAyahGame
            selectedSurahId={selectedSurahId}
            onNavigate={(mode) => setCurrentMode(mode)}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {currentMode === 'LISTENING' && (
          <ListeningGame
            onNavigate={(mode) => setCurrentMode(mode)}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {currentMode === 'MEMORIZATION' && (
          <MemorizationView
            onNavigate={(mode) => setCurrentMode(mode)}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {currentMode === 'DAILY_CHALLENGE' && (
          <DailyChallengeView
            onNavigate={(mode) => setCurrentMode(mode)}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {/* Fallback for achievements or profile modes directed from header modals */}
        {currentMode === 'ACHIEVEMENTS' && (
          <div className="max-w-4xl mx-auto px-4 py-8 text-center space-y-6">
            <h2 className="text-3xl font-extrabold">Koleksi Penghargaan</h2>
            <p className="text-slate-500">Semua badge dan pencapaian kamu sudah terbuka dengan gemilang!</p>
            <button
              onClick={() => setCurrentMode('HOME')}
              className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-2xl"
            >
              Kembali ke Beranda
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-emerald-100 dark:border-slate-800 text-center text-xs text-slate-400 bg-white/50 dark:bg-slate-900/50">
        <p>Sahabat Qurani · Game Edukasi Al-Qur'an Anak Indonesia 💚</p>
        <p className="mt-1">Dataset Al-Qur'an Standar Kemenag RI & Murottal Qari Terverifikasi</p>
      </footer>

      {/* Modals */}
      <ParentModal
        isOpen={isParentOpen}
        onClose={() => setIsParentOpen(false)}
        profile={profile}
        settings={settings}
        onSaveSettings={handleSaveSettings}
      />

      <AchievementModal
        isOpen={isAchievementOpen}
        onClose={() => setIsAchievementOpen(false)}
        achievements={achievements}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={profile}
        onSaveProfile={handleUpdateProfile}
      />

    </div>
  );
}
