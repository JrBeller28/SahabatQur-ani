export type GameMode = 
  | 'HOME'
  | 'SURAH_MAP'
  | 'COMPLETE_AYAH'
  | 'ARRANGE_AYAH'
  | 'LISTENING'
  | 'MEMORIZATION'
  | 'DAILY_CHALLENGE'
  | 'ACHIEVEMENTS'
  | 'PROFILE'
  | 'PARENT_DASHBOARD';

export interface Ayah {
  surahNumber: number;
  surahName: string;
  arabicName: string;
  ayahNumber: number;
  arabicText: string;
  translation: string;
  audioUrl?: string;
  verificationStatus: 'VERIFIED' | 'PENDING';
  source: string;
}

export interface SurahWorld {
  id: number;
  name: string;
  arabicName: string;
  numberOfAyahs: number;
  description: string;
  unlocked: boolean;
  starsEarned: number;
  maxStars: number;
  themeColor: string;
}

export interface PlayerProfile {
  name: string;
  avatar: string; // emoji or icon id
  level: number;
  xp: number;
  stars: number;
  streakDays: number;
  lastActiveDate: string;
  studyTimeMinutes: number;
  completedAyahsCount: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  rewardStars: number;
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  rewardStars: number;
  completed: boolean;
  target: number;
  progress: number;
}

export interface ParentSettings {
  pin: string;
  dailyTimeLimitMinutes: number;
  allowedModes: GameMode[];
  soundEnabled: boolean;
}
