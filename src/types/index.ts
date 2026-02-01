/**
 * MysticAI - Core Type Definitions
 * =================================
 * Central type system for the horoscope and tarot application
 */

// ============================================================================
// USER & AUTHENTICATION
// ============================================================================

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
  isGuest: boolean;
  subscription: SubscriptionStatus;
}

export interface UserProfile {
  userId: string;
  birthDate?: Date;
  birthTime?: string;
  birthPlace?: string;
  zodiacSign?: ZodiacSign;
  lifeFocus: LifeFocus[];
  tonePreference: ToneType;
  notificationsEnabled: boolean;
}

export type ZodiacSign = 
  | 'aries' | 'taurus' | 'gemini' | 'cancer' 
  | 'leo' | 'virgo' | 'libra' | 'scorpio' 
  | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export type LifeFocus = 'love' | 'career' | 'money' | 'health' | 'spirituality' | 'family';

export type ToneType = 'mystical' | 'practical' | 'playful' | 'spiritual';

// ============================================================================
// SUBSCRIPTION & PAYMENTS
// ============================================================================

export interface SubscriptionStatus {
  tier: SubscriptionTier;
  expiresAt?: Date;
  startedAt?: Date;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
}

export type SubscriptionTier = 'free' | 'premium' | 'pro';

export interface PaymentIntent {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  type: 'subscription' | 'one_time';
  createdAt: Date;
}

// ============================================================================
// HOROSCOPE SYSTEM
// ============================================================================

export interface Horoscope {
  id: string;
  userId: string;
  zodiacSign: ZodiacSign;
  type: HoroscopeType;
  tone: ToneType;
  content: HoroscopeContent;
  lucky: LuckyElements;
  createdAt: Date;
  expiresAt: Date;
  isPremium: boolean;
}

export type HoroscopeType = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface HoroscopeContent {
  overview: string;
  love: string;
  career: string;
  money: string;
  health: string;
  advice: string;
  affirmation: string;
}

export interface LuckyElements {
  numbers: number[];
  colors: string[];
  stones: string[];
  compatibility: ZodiacSign[];
}

// ============================================================================
// TAROT SYSTEM
// ============================================================================

export interface TarotReading {
  id: string;
  userId: string;
  spreadType: SpreadType;
  cards: DrawnCard[];
  interpretation: TarotInterpretation;
  question?: string;
  createdAt: Date;
  isPremium: boolean;
}

export type SpreadType = 
  | 'single' 
  | 'three_card' 
  | 'celtic_cross' 
  | 'relationship' 
  | 'career_path';

export interface DrawnCard {
  card: TarotCard;
  position: number;
  isReversed: boolean;
  meaning: string;
}

export interface TarotCard {
  id: string;
  name: string;
  arcana: 'major' | 'minor';
  suit?: TarotSuit;
  number?: number;
  image: string;
  uprightMeaning: string;
  reversedMeaning: string;
  keywords: string[];
  element: string;
  planet?: string;
  zodiac?: ZodiacSign[];
}

export type TarotSuit = 'cups' | 'pentacles' | 'swords' | 'wands';

export interface TarotInterpretation {
  overall: string;
  positions: PositionInterpretation[];
  advice: string;
  outcome: string;
}

export interface PositionInterpretation {
  position: number;
  title: string;
  meaning: string;
}

// ============================================================================
// AI PROMPT SYSTEM
// ============================================================================

export interface PromptTemplate {
  id: string;
  name: string;
  type: 'horoscope' | 'tarot' | 'general';
  systemPrompt: string;
  userPromptTemplate: string;
  variables: string[];
  isActive: boolean;
  version: number;
}

export interface AIGenerationRequest {
  type: 'horoscope' | 'tarot';
  templateId: string;
  variables: Record<string, any>;
  userContext?: UserContext;
}

export interface UserContext {
  recentReadings: string[];
  preferences: ToneType;
  lifeFocus: LifeFocus[];
  zodiacSign: ZodiacSign;
}

// ============================================================================
// ADMIN & ANALYTICS
// ============================================================================

export interface AdminMetrics {
  totalUsers: number;
  activeUsers: number;
  premiumUsers: number;
  dailyHoroscopes: number;
  tarotReadings: number;
  revenue: number;
  conversionRate: number;
}

export interface FeatureFlag {
  id: string;
  name: string;
  enabled: boolean;
  tier: SubscriptionTier;
  description: string;
}

// ============================================================================
// API RESPONSES
// ============================================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: PaginationMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
