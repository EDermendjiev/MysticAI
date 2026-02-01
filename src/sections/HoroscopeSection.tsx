/**
 * HoroscopeSection - Horoscope generation and display
 * Allows users to generate and view personalized horoscopes
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HoroscopeCard } from '@/components/HoroscopeCard';
import { useProfile, useSubscription, useReadingsStore, useUIStore } from '@/store';
import { generateMockHoroscope } from '@/data/prompts';
import type { Horoscope, HoroscopeType, ZodiacSign } from '@/types';

const horoscopeTypes: { value: HoroscopeType; label: string; tier: 'free' | 'premium' | 'pro' }[] = [
  { value: 'daily', label: 'Daily', tier: 'free' },
  { value: 'weekly', label: 'Weekly', tier: 'free' },
  { value: 'monthly', label: 'Monthly', tier: 'premium' },
  { value: 'yearly', label: 'Yearly', tier: 'pro' }
];

export function HoroscopeSection() {
  const [activeType, setActiveType] = useState<HoroscopeType>('daily');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedHoroscope, setGeneratedHoroscope] = useState<Horoscope | null>(null);
  
  const { profile, hasCompleteProfile } = useProfile();
  const { checkFeatureAccess } = useSubscription();
  const addHoroscope = useReadingsStore((state) => state.addHoroscope);
  const setSubscriptionModalOpen = useUIStore((state) => state.setSubscriptionModalOpen);

  const zodiacSign = profile?.zodiacSign;
  const tone = profile?.tonePreference || 'mystical';

  const handleGenerate = async () => {
    const typeConfig = horoscopeTypes.find(t => t.value === activeType);
    
    if (!typeConfig) return;
    
    // Check if user has access to this type
    if (!checkFeatureAccess(typeConfig.tier)) {
      setSubscriptionModalOpen(true);
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock horoscope
    const mockContent = generateMockHoroscope(
      (zodiacSign || 'aries') as ZodiacSign,
      activeType,
      tone
    );
    
    const horoscope: Horoscope = {
      id: `horo-${Date.now()}`,
      userId: profile?.userId || 'guest',
      zodiacSign: (zodiacSign || 'aries') as ZodiacSign,
      type: activeType,
      tone,
      content: mockContent,
      lucky: mockContent.lucky,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      isPremium: typeConfig.tier !== 'free'
    };
    
    setGeneratedHoroscope(horoscope);
    addHoroscope(horoscope);
    setIsGenerating(false);
  };

  // If no profile, show onboarding prompt
  if (!hasCompleteProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-violet-500/20 flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-violet-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Complete Your Profile</h2>
          <p className="text-slate-400 mb-6">
            To generate personalized horoscopes, we need to know your zodiac sign and preferences.
          </p>
          <Button
            onClick={() => useUIStore.getState().setOnboardingOpen(true)}
            className="bg-violet-600 hover:bg-violet-500"
          >
            Set Up Profile
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Your{' '}
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              Cosmic Guidance
            </span>
          </h1>
          <p className="text-slate-400">
            Personalized horoscopes based on your zodiac sign and celestial alignments
          </p>
        </motion.div>

        {/* Type selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Tabs value={activeType} onValueChange={(v) => setActiveType(v as HoroscopeType)}>
            <TabsList className="grid grid-cols-4 bg-slate-900/50 border border-white/5">
              {horoscopeTypes.map((type) => {
                const hasAccess = checkFeatureAccess(type.tier);
                return (
                  <TabsTrigger
                    key={type.value}
                    value={type.value}
                    disabled={!hasAccess}
                    className="relative data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-200"
                  >
                    {type.label}
                    {!hasAccess && (
                      <Lock className="w-3 h-3 ml-1 inline opacity-50" />
                    )}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Horoscope display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <HoroscopeCard
            horoscope={generatedHoroscope || undefined}
            zodiacSign={zodiacSign}
            type={activeType}
            onGenerate={handleGenerate}
            isLoading={isGenerating}
          />
        </motion.div>

        {/* Info cards */}
        {!generatedHoroscope && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {[
              {
                title: 'Daily Updates',
                description: 'Fresh cosmic guidance every day based on current planetary positions',
                icon: Calendar
              },
              {
                title: 'AI-Powered',
                description: 'Advanced language models interpret celestial patterns for you',
                icon: Sparkles
              },
              {
                title: 'Personalized',
                description: 'Tailored to your zodiac sign, preferences, and life focus areas',
                icon: Sparkles
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-slate-900/30 border border-white/5"
                >
                  <Icon className="w-5 h-5 text-violet-400 mb-2" />
                  <h4 className="font-medium text-slate-200 mb-1">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.description}</p>
                </div>
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
}
