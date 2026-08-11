import { create } from 'zustand';
import { User, Mastery } from '@/types/domain';
import { mockUser, mockMasteryStats } from '@/services/mockData';
import { Language } from '@/services/translations';

interface UserState {
  user: User;
  language: Language;
  masteryStats: Mastery[];
  setLanguage: (lang: Language) => void;
  updateDisplayName: (name: string) => void;
  resetUserProgress: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: { ...mockUser },
  language: 'en',
  masteryStats: [...mockMasteryStats],

  setLanguage: (lang) => set({ language: lang }),

  updateDisplayName: (newName) =>
    set((state) => ({
      user: { ...state.user, displayName: newName },
    })),

  resetUserProgress: () =>
    set((state) => ({
      user: {
        ...state.user,
        xp: 0,
        level: 1,
        streakDays: 1,
      },
      masteryStats: state.masteryStats.map((stat) => ({
        ...stat,
        masteryScore: 0,
        attemptsCount: 0,
        errorCount: 0,
        hintsRequested: 0,
      })),
    })),
}));
