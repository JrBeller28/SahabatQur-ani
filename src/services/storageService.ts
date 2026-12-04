import { PlayerProfile, Achievement, DailyChallenge, ParentSettings } from '../types/game';

const PROFILE_KEY = 'sahabat_qurani_profile_v1';
const ACHIEVEMENTS_KEY = 'sahabat_qurani_achievements_v1';
const CHALLENGES_KEY = 'sahabat_qurani_challenges_v1';
const SETTINGS_KEY = 'sahabat_qurani_settings_v1';
const COMPLETED_AYAHS_KEY = 'sahabat_qurani_completed_ayahs_v1';

export const DEFAULT_PROFILE: PlayerProfile = {
  name: "Sahabat Cilik",
  avatar: "👦",
  level: 1,
  xp: 0,
  stars: 15,
  streakDays: 3,
  lastActiveDate: new Date().toISOString().split('T')[0],
  studyTimeMinutes: 12,
  completedAyahsCount: 4
};

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_step',
    title: 'Langkah Pertama',
    description: 'Menyelesaikan sesi latihan ayat pertama.',
    icon: '🌱',
    unlocked: true,
    progress: 1,
    maxProgress: 1,
    rewardStars: 5
  },
  {
    id: 'fatihah_friend',
    title: 'Sahabat Al-Fatihah',
    description: 'Menyelesaikan seluruh ayat Surah Al-Fatihah.',
    icon: '⭐',
    unlocked: false,
    progress: 2,
    maxProgress: 7,
    rewardStars: 20
  },
  {
    id: 'ikhlas_lover',
    title: 'Pecinta Al-Ikhlas',
    description: 'Menguasai Surah Al-Ikhlas dengan sempurna.',
    icon: '💚',
    unlocked: true,
    progress: 4,
    maxProgress: 4,
    rewardStars: 15
  },
  {
    id: 'murottal_listener',
    title: 'Pendengar Murottal',
    description: 'Mendengarkan 10 bacaan audio ayat Al-Qur\'an.',
    icon: '🎧',
    unlocked: false,
    progress: 3,
    maxProgress: 10,
    rewardStars: 10
  },
  {
    id: 'consistent_learner',
    title: 'Konsisten Belajar',
    description: 'Belajar 3 hari berturut-turut.',
    icon: '🔥',
    unlocked: true,
    progress: 3,
    maxProgress: 3,
    rewardStars: 25
  },
  {
    id: 'juz_amma_explorer',
    title: 'Penjelajah Juz Amma',
    description: 'Membuka dan berlatih di 5 Surah berbeda.',
    icon: '🌍',
    unlocked: false,
    progress: 3,
    maxProgress: 5,
    rewardStars: 30
  }
];

export const DEFAULT_CHALLENGES: DailyChallenge[] = [
  {
    id: 'c1',
    title: 'Lengkapi 3 Ayat',
    description: 'Selesaikan 3 latihan melengkapi ayat hari ini.',
    rewardStars: 10,
    completed: false,
    target: 3,
    progress: 1
  },
  {
    id: 'c2',
    title: 'Dengarkan Murottal',
    description: 'Dengarkan audio ayat pilihan minimal 2 kali.',
    rewardStars: 5,
    completed: true,
    target: 2,
    progress: 2
  },
  {
    id: 'c3',
    title: 'Susun Kata Al-Qur\'an',
    description: 'Selesaikan permainan menyusun ayat 1 kali.',
    rewardStars: 15,
    completed: false,
    target: 1,
    progress: 0
  }
];

export const DEFAULT_SETTINGS: ParentSettings = {
  pin: '1234',
  dailyTimeLimitMinutes: 30,
  allowedModes: ['HOME', 'SURAH_MAP', 'COMPLETE_AYAH', 'ARRANGE_AYAH', 'LISTENING', 'MEMORIZATION', 'DAILY_CHALLENGE', 'ACHIEVEMENTS', 'PROFILE'],
  soundEnabled: true
};

export const storageService = {
  getProfile(): PlayerProfile {
    try {
      const data = localStorage.getItem(PROFILE_KEY);
      return data ? JSON.parse(data) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  },

  saveProfile(profile: PlayerProfile) {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {}
  },

  getAchievements(): Achievement[] {
    try {
      const data = localStorage.getItem(ACHIEVEMENTS_KEY);
      return data ? JSON.parse(data) : DEFAULT_ACHIEVEMENTS;
    } catch {
      return DEFAULT_ACHIEVEMENTS;
    }
  },

  saveAchievements(achievements: Achievement[]) {
    try {
      localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
    } catch {}
  },

  getChallenges(): DailyChallenge[] {
    try {
      const data = localStorage.getItem(CHALLENGES_KEY);
      return data ? JSON.parse(data) : DEFAULT_CHALLENGES;
    } catch {
      return DEFAULT_CHALLENGES;
    }
  },

  saveChallenges(challenges: DailyChallenge[]) {
    try {
      localStorage.setItem(CHALLENGES_KEY, JSON.stringify(challenges));
    } catch {}
  },

  getSettings(): ParentSettings {
    try {
      const data = localStorage.getItem(SETTINGS_KEY);
      return data ? JSON.parse(data) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings(settings: ParentSettings) {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {}
  },

  getCompletedAyahs(): Record<string, boolean> {
    try {
      const data = localStorage.getItem(COMPLETED_AYAHS_KEY);
      return data ? JSON.parse(data) : { "1-1": true, "1-2": true, "112-1": true, "112-2": true };
    } catch {
      return { "1-1": true, "1-2": true, "112-1": true, "112-2": true };
    }
  },

  markAyahCompleted(surahNumber: number, ayahNumber: number) {
    try {
      const completed = this.getCompletedAyahs();
      completed[`${surahNumber}-${ayahNumber}`] = true;
      localStorage.setItem(COMPLETED_AYAHS_KEY, JSON.stringify(completed));
    } catch {}
  }
};
