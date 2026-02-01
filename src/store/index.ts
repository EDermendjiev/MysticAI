/**
 * MysticAI - Global State Management
 * ==================================
 * Zustand store for user data, subscriptions, readings, and UI state
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  User, 
  UserProfile, 
  SubscriptionStatus, 
  Horoscope, 
  TarotReading,
  ZodiacSign,
  ToneType,
  LifeFocus,
  SubscriptionTier
} from '@/types';

// ============================================================================
// USER STORE
// ============================================================================

interface UserState {
  // User data
  user: User | null;
  profile: UserProfile | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  login: (user: User) => void;
  logout: () => void;
  enableGuestMode: () => void;
  setZodiacSign: (sign: ZodiacSign) => void;
  setTonePreference: (tone: ToneType) => void;
  setLifeFocus: (focus: LifeFocus[]) => void;
  setBirthData: (data: { birthDate?: Date; birthTime?: string; birthPlace?: string }) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      profile: null,
      isAuthenticated: false,
      isGuest: false,

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      
      setProfile: (profile) => set({ profile }),
      
      updateProfile: (updates) => {
        const current = get().profile;
        if (current) {
          set({ profile: { ...current, ...updates } });
        }
      },
      
      login: (user) => set({ 
        user, 
        isAuthenticated: true, 
        isGuest: false 
      }),
      
      logout: () => set({ 
        user: null, 
        profile: null, 
        isAuthenticated: false, 
        isGuest: false 
      }),
      
      enableGuestMode: () => set({ 
        isGuest: true, 
        isAuthenticated: false,
        user: {
          id: `guest-${Date.now()}`,
          email: '',
          name: 'Mystic Traveler',
          createdAt: new Date(),
          updatedAt: new Date(),
          isGuest: true,
          subscription: { tier: 'free' }
        },
        profile: {
          userId: `guest-${Date.now()}`,
          lifeFocus: [],
          tonePreference: 'mystical',
          notificationsEnabled: false
        }
      }),
      
      setZodiacSign: (sign) => {
        const current = get().profile;
        if (current) {
          set({ profile: { ...current, zodiacSign: sign } });
        }
      },
      
      setTonePreference: (tone) => {
        const current = get().profile;
        if (current) {
          set({ profile: { ...current, tonePreference: tone } });
        }
      },
      
      setLifeFocus: (focus) => {
        const current = get().profile;
        if (current) {
          set({ profile: { ...current, lifeFocus: focus } });
        }
      },
      
      setBirthData: (data) => {
        const current = get().profile;
        if (current) {
          set({ 
            profile: { 
              ...current, 
              birthDate: data.birthDate,
              birthTime: data.birthTime,
              birthPlace: data.birthPlace
            } 
          });
        }
      }
    }),
    {
      name: 'mysticai-user-storage',
      partialize: (state) => ({ 
        user: state.user, 
        profile: state.profile,
        isGuest: state.isGuest 
      })
    }
  )
);

// ============================================================================
// SUBSCRIPTION STORE
// ============================================================================

interface SubscriptionState {
  subscription: SubscriptionStatus;
  isLoading: boolean;
  
  // Actions
  setSubscription: (sub: SubscriptionStatus) => void;
  upgradeToPremium: () => void;
  upgradeToPro: () => void;
  cancelSubscription: () => void;
  checkFeatureAccess: (featureTier: SubscriptionTier) => boolean;
}

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set, get) => ({
      subscription: { tier: 'free' },
      isLoading: false,

      setSubscription: (subscription) => set({ subscription }),
      
      upgradeToPremium: () => set({
        subscription: {
          tier: 'premium',
          startedAt: new Date(),
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
        }
      }),
      
      upgradeToPro: () => set({
        subscription: {
          tier: 'pro',
          startedAt: new Date(),
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        }
      }),
      
      cancelSubscription: () => set({
        subscription: { tier: 'free' }
      }),
      
      checkFeatureAccess: (featureTier) => {
        const tiers: Record<SubscriptionTier, number> = {
          free: 0,
          premium: 1,
          pro: 2
        };
        const current = tiers[get().subscription.tier];
        const required = tiers[featureTier];
        return current >= required;
      }
    }),
    {
      name: 'mysticai-subscription-storage'
    }
  )
);

// ============================================================================
// READINGS STORE
// ============================================================================

interface ReadingsState {
  horoscopes: Horoscope[];
  tarotReadings: TarotReading[];
  currentHoroscope: Horoscope | null;
  currentTarotReading: TarotReading | null;
  readingHistory: string[]; // IDs of recent readings for context
  
  // Actions
  addHoroscope: (horoscope: Horoscope) => void;
  addTarotReading: (reading: TarotReading) => void;
  setCurrentHoroscope: (horoscope: Horoscope | null) => void;
  setCurrentTarotReading: (reading: TarotReading | null) => void;
  getRecentThemes: (count?: number) => string[];
  clearHistory: () => void;
}

export const useReadingsStore = create<ReadingsState>()(
  persist(
    (set, get) => ({
      horoscopes: [],
      tarotReadings: [],
      currentHoroscope: null,
      currentTarotReading: null,
      readingHistory: [],

      addHoroscope: (horoscope) => {
        const state = get();
        set({
          horoscopes: [horoscope, ...state.horoscopes].slice(0, 50), // Keep last 50
          currentHoroscope: horoscope,
          readingHistory: [horoscope.id, ...state.readingHistory].slice(0, 10)
        });
      },
      
      addTarotReading: (reading) => {
        const state = get();
        set({
          tarotReadings: [reading, ...state.tarotReadings].slice(0, 50),
          currentTarotReading: reading,
          readingHistory: [reading.id, ...state.readingHistory].slice(0, 10)
        });
      },
      
      setCurrentHoroscope: (horoscope) => set({ currentHoroscope: horoscope }),
      
      setCurrentTarotReading: (reading) => set({ currentTarotReading: reading }),
      
      getRecentThemes: (count = 5) => {
        const state = get();
        // Extract themes from recent readings (simplified)
        return state.readingHistory.slice(0, count);
      },
      
      clearHistory: () => set({ 
        horoscopes: [], 
        tarotReadings: [], 
        readingHistory: [] 
      })
    }),
    {
      name: 'mysticai-readings-storage'
    }
  )
);

// ============================================================================
// UI STORE
// ============================================================================

interface UIState {
  // Theme
  isDarkMode: boolean;
  
  // Navigation
  currentSection: string;
  
  // Modals/Overlays
  isOnboardingOpen: boolean;
  isSubscriptionModalOpen: boolean;
  isProfileModalOpen: boolean;
  
  // Loading states
  isGenerating: boolean;
  
  // Actions
  toggleDarkMode: () => void;
  setCurrentSection: (section: string) => void;
  setOnboardingOpen: (open: boolean) => void;
  setSubscriptionModalOpen: (open: boolean) => void;
  setProfileModalOpen: (open: boolean) => void;
  setGenerating: (generating: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      isDarkMode: true,
      currentSection: 'home',
      isOnboardingOpen: false,
      isSubscriptionModalOpen: false,
      isProfileModalOpen: false,
      isGenerating: false,

      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      setCurrentSection: (section) => set({ currentSection: section }),
      setOnboardingOpen: (open) => set({ isOnboardingOpen: open }),
      setSubscriptionModalOpen: (open) => set({ isSubscriptionModalOpen: open }),
      setProfileModalOpen: (open) => set({ isProfileModalOpen: open }),
      setGenerating: (generating) => set({ isGenerating: generating })
    }),
    {
      name: 'mysticai-ui-storage',
      partialize: (state) => ({ isDarkMode: state.isDarkMode })
    }
  )
);

// ============================================================================
// ADMIN STORE
// ============================================================================

interface AdminState {
  featureFlags: Record<string, boolean>;
  promptVersions: Record<string, number>;
  
  // Actions
  toggleFeature: (feature: string) => void;
  setFeatureAccess: (feature: string, enabled: boolean) => void;
  incrementPromptVersion: (promptId: string) => void;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      featureFlags: {
        dailyHoroscope: true,
        weeklyHoroscope: true,
        monthlyHoroscope: true,
        dailyTarot: true,
        threeCardSpread: true,
        celticCross: false, // Premium
        relationshipSpread: false, // Premium
        careerSpread: false, // Premium
        advancedInterpretations: false, // Premium
        readingHistory: true,
        exportReadings: false // Pro
      },
      promptVersions: {},

      toggleFeature: (feature) => set((state) => ({
        featureFlags: {
          ...state.featureFlags,
          [feature]: !state.featureFlags[feature]
        }
      })),
      
      setFeatureAccess: (feature, enabled) => set((state) => ({
        featureFlags: {
          ...state.featureFlags,
          [feature]: enabled
        }
      })),
      
      incrementPromptVersion: (promptId) => set((state) => ({
        promptVersions: {
          ...state.promptVersions,
          [promptId]: (state.promptVersions[promptId] || 1) + 1
        }
      }))
    }),
    {
      name: 'mysticai-admin-storage'
    }
  )
);

// ============================================================================
// COMBINED HOOKS
// ============================================================================

export function useAuth() {
  const user = useUserStore((state) => state.user);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  const isGuest = useUserStore((state) => state.isGuest);
  const login = useUserStore((state) => state.login);
  const logout = useUserStore((state) => state.logout);
  const enableGuestMode = useUserStore((state) => state.enableGuestMode);

  return {
    user,
    isAuthenticated,
    isGuest,
    isLoggedIn: isAuthenticated || isGuest,
    login,
    logout,
    enableGuestMode
  };
}

export function useProfile() {
  const profile = useUserStore((state) => state.profile);
  const updateProfile = useUserStore((state) => state.updateProfile);
  const setZodiacSign = useUserStore((state) => state.setZodiacSign);
  const setTonePreference = useUserStore((state) => state.setTonePreference);
  const setLifeFocus = useUserStore((state) => state.setLifeFocus);
  const setBirthData = useUserStore((state) => state.setBirthData);

  return {
    profile,
    updateProfile,
    setZodiacSign,
    setTonePreference,
    setLifeFocus,
    setBirthData,
    hasCompleteProfile: !!profile?.zodiacSign
  };
}

export function useSubscription() {
  const subscription = useSubscriptionStore((state) => state.subscription);
  const upgradeToPremium = useSubscriptionStore((state) => state.upgradeToPremium);
  const upgradeToPro = useSubscriptionStore((state) => state.upgradeToPro);
  const checkFeatureAccess = useSubscriptionStore((state) => state.checkFeatureAccess);

  return {
    subscription,
    tier: subscription.tier,
    isPremium: subscription.tier === 'premium' || subscription.tier === 'pro',
    isPro: subscription.tier === 'pro',
    upgradeToPremium,
    upgradeToPro,
    checkFeatureAccess
  };
}
