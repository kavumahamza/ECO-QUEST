import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Event } from '../types';
import { api } from '../api/client';
import { badges } from '../data/badges';

// Helper function to check and award badges based on streak and points
const checkAndAwardBadges = (user: User): string[] => {
  const newUnlockedBadges = [...user.unlockedBadges];
  
  badges.forEach((badge) => {
    // Skip if already unlocked
    if (newUnlockedBadges.includes(badge.id)) return;
    
    // Check streak badges
    if (badge.category === 'streak' && badge.requiredStreak) {
      if (user.streak >= badge.requiredStreak) {
        newUnlockedBadges.push(badge.id);
      }
    }
    
    // Check points badges
    if (badge.category === 'points' && badge.requiredPoints) {
      if (user.points >= badge.requiredPoints) {
        newUnlockedBadges.push(badge.id);
      }
    }
  });
  
  return newUnlockedBadges;
};

interface StoreState {
  user: User;
  events: Event[];
  leaderboard: any[];
  theme: 'light' | 'dark';
  isLoading: boolean;
  
  toggleTheme: () => void;
  fetchUser: () => Promise<void>;
  fetchEvents: () => Promise<void>;
  fetchLeaderboard: () => Promise<void>;
  joinEvent: (eventId: string) => Promise<void>;
  completeAction: (actionId: string, points: number) => Promise<void>;
  updateStreak: (newStreak: number) => void;
  checkBadges: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      user: {
        username: 'EcoWarrior',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eco',
        points: 0,
        streak: 0,
        lastActivityDate: null,
        unlockedBadges: [],
      },
      events: [],
      leaderboard: [],
      theme: 'dark',
      isLoading: false,

      toggleTheme: () => {
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }));
      },

      fetchUser: async () => {
        try {
          const user = await api.getUser();
          // Check and award badges when user data is fetched
          const unlockedBadges = checkAndAwardBadges(user);
          set({ user: { ...user, unlockedBadges } });
        } catch (error) {
          console.error(error);
        }
      },

      fetchEvents: async () => {
        try {
          const events = await api.getEvents();
          set({ events });
        } catch (error) {
          console.error(error);
        }
      },

      fetchLeaderboard: async () => {
        try {
          const leaderboard = await api.getLeaderboard();
          set({ leaderboard });
        } catch (error) {
          console.error(error);
        }
      },

      joinEvent: async (eventId) => {
        try {
          await api.joinEvent(eventId);
          // Refresh events to update participant count
          get().fetchEvents();
        } catch (error) {
          console.error(error);
        }
      },

      completeAction: async (actionId, points) => {
        try {
          // Optimistic update with badge check
          set((state) => {
            const updatedUser = { 
              ...state.user, 
              points: state.user.points + points 
            };
            const unlockedBadges = checkAndAwardBadges(updatedUser);
            return {
              user: { ...updatedUser, unlockedBadges }
            };
          });
          
          await api.completeAction(points, actionId);
          // Refresh user to get exact state (streak, etc)
          get().fetchUser();
        } catch (error) {
          console.error(error);
        }
      },

      updateStreak: (newStreak) => {
        set((state) => {
          const updatedUser = { 
            ...state.user, 
            streak: newStreak,
            lastActivityDate: new Date().toISOString()
          };
          const unlockedBadges = checkAndAwardBadges(updatedUser);
          return {
            user: { ...updatedUser, unlockedBadges }
          };
        });
      },

      checkBadges: () => {
        set((state) => {
          const unlockedBadges = checkAndAwardBadges(state.user);
          return {
            user: { ...state.user, unlockedBadges }
          };
        });
      },
    }),
    {
      name: 'eco-quest-storage',
      partialize: (state) => ({ theme: state.theme, user: state.user }), // Persist theme and user data locally
    }
  )
);
