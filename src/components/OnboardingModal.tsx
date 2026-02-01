/**
 * OnboardingModal - User profile creation flow
 * Collects birth data and preferences for personalized readings
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Calendar, 
  Clock, 
  MapPin,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUserStore, useUIStore } from '@/store';
import { zodiacData, getZodiacByDate } from '@/data/zodiacData';
import type { ToneType, LifeFocus, ZodiacSign } from '@/types';

const steps = [
  { id: 'welcome', title: 'Welcome' },
  { id: 'birth', title: 'Birth Details' },
  { id: 'zodiac', title: 'Your Sign' },
  { id: 'focus', title: 'Life Focus' },
  { id: 'tone', title: 'Your Style' },
  { id: 'complete', title: 'All Set!' }
];

export const lifeFocusOptions: { value: LifeFocus; label: string; icon: string }[] = [
  { value: 'love', label: 'Love & Relationships', icon: '💕' },
  { value: 'career', label: 'Career & Work', icon: '💼' },
  { value: 'money', label: 'Money & Finances', icon: '💰' },
  { value: 'health', label: 'Health & Wellness', icon: '🌿' },
  { value: 'spirituality', label: 'Spiritual Growth', icon: '🔮' },
  { value: 'family', label: 'Family & Home', icon: '🏠' }
];

export const toneOptions: { value: ToneType; label: string; description: string }[] = [
  { value: 'mystical', label: 'Mystical', description: 'Celestial metaphors and cosmic wisdom' },
  { value: 'practical', label: 'Practical', description: 'Actionable advice and real-world insights' },
  { value: 'playful', label: 'Playful', description: 'Fun, lighthearted with emojis and humor' },
  { value: 'spiritual', label: 'Spiritual', description: 'Deep, introspective soul guidance' }
];

export function OnboardingModal() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    birthDate: '',
    birthTime: '',
    birthPlace: '',
    zodiacSign: '' as ZodiacSign | '',
    lifeFocus: [] as LifeFocus[],
    tone: 'mystical' as ToneType
  });
  
  const isOpen = useUIStore((state) => state.isOnboardingOpen);
  const setOnboardingOpen = useUIStore((state) => state.setOnboardingOpen);
  const setUser = useUserStore((state) => state.setUser);
  const setProfile = useUserStore((state) => state.setProfile);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // Create user and profile
    const userId = `user-${Date.now()}`;
    
    setUser({
      id: userId,
      email: '',
      name: 'Mystic Traveler',
      createdAt: new Date(),
      updatedAt: new Date(),
      isGuest: false,
      subscription: { tier: 'free' }
    });

    setProfile({
      userId,
      birthDate: formData.birthDate ? new Date(formData.birthDate) : undefined,
      birthTime: formData.birthTime || undefined,
      birthPlace: formData.birthPlace || undefined,
      zodiacSign: formData.zodiacSign as ZodiacSign,
      lifeFocus: formData.lifeFocus,
      tonePreference: formData.tone,
      notificationsEnabled: false
    });

    setOnboardingOpen(false);
  };

  const handleSkip = () => {
    setOnboardingOpen(false);
  };

  const detectZodiac = () => {
    if (formData.birthDate) {
      const date = new Date(formData.birthDate);
      const sign = getZodiacByDate(date.getMonth() + 1, date.getDate());
      setFormData({ ...formData, zodiacSign: sign });
      return sign;
    }
    return null;
  };

  const toggleLifeFocus = (focus: LifeFocus) => {
    const current = formData.lifeFocus;
    if (current.includes(focus)) {
      setFormData({ ...formData, lifeFocus: current.filter(f => f !== focus) });
    } else {
      setFormData({ ...formData, lifeFocus: [...current, focus] });
    }
  };

  const renderStep = () => {
    switch (steps[currentStep].id) {
      case 'welcome':
        return (
          <div className="text-center py-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Welcome to MysticAI
            </h2>
            <p className="text-slate-400 max-w-sm mx-auto mb-6">
              Your personal cosmic companion for horoscopes, tarot readings, and celestial guidance tailored just for you.
            </p>
            <div className="flex gap-3 justify-center">
              <Button onClick={handleNext} className="bg-violet-600 hover:bg-violet-500">
                Get Started
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="ghost" onClick={handleSkip} className="text-slate-400">
                Skip for now
              </Button>
            </div>
          </div>
        );

      case 'birth':
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-white mb-2">Your Birth Details</h2>
              <p className="text-sm text-slate-400">This helps us calculate your cosmic blueprint</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label className="text-slate-300 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Birth Date
                </Label>
                <Input
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                  className="mt-2 bg-slate-900/50 border-white/10 text-white"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-slate-300 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Birth Time (optional)
                  </Label>
                  <Input
                    type="time"
                    value={formData.birthTime}
                    onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                    className="mt-2 bg-slate-900/50 border-white/10 text-white"
                  />
                </div>
                <div>
                  <Label className="text-slate-300 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Birth Place (optional)
                  </Label>
                  <Input
                    value={formData.birthPlace}
                    onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
                    placeholder="City, Country"
                    className="mt-2 bg-slate-900/50 border-white/10 text-white placeholder:text-slate-600"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex justify-between pt-4">
              <Button variant="ghost" onClick={handleBack} className="text-slate-400">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button 
                onClick={() => {
                  detectZodiac();
                  handleNext();
                }}
                disabled={!formData.birthDate}
                className="bg-violet-600 hover:bg-violet-500"
              >
                Continue
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        );

      case 'zodiac':
        const detectedSign = formData.zodiacSign || detectZodiac();
        const signData = detectedSign ? zodiacData[detectedSign] : null;
        
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-white mb-2">Your Zodiac Sign</h2>
              <p className="text-sm text-slate-400">Based on your birth date</p>
            </div>
            
            {signData && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 border border-violet-500/30"
              >
                <div className="text-6xl mb-3">{signData.symbol}</div>
                <h3 className="text-2xl font-bold text-white mb-1">{signData.name}</h3>
                <p className="text-sm text-violet-300 mb-3">{signData.dates}</p>
                <div className="flex justify-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-sm text-slate-300 capitalize">
                    {signData.element} Element
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-sm text-slate-300 capitalize">
                    {signData.modality}
                  </span>
                </div>
              </motion.div>
            )}
            
            <div className="flex justify-between pt-4">
              <Button variant="ghost" onClick={handleBack} className="text-slate-400">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button onClick={handleNext} className="bg-violet-600 hover:bg-violet-500">
                Continue
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        );

      case 'focus':
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-white mb-2">What Matters to You?</h2>
              <p className="text-sm text-slate-400">Select areas you'd like guidance on</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {lifeFocusOptions.map((option) => {
                const isSelected = formData.lifeFocus.includes(option.value);
                return (
                  <motion.button
                    key={option.value}
                    onClick={() => toggleLifeFocus(option.value)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-violet-500/20 border-violet-500/50'
                        : 'bg-slate-900/50 border-white/10 hover:border-white/20'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="text-2xl mb-2">{option.icon}</div>
                    <div className={`text-sm font-medium ${isSelected ? 'text-violet-200' : 'text-slate-300'}`}>
                      {option.label}
                    </div>
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-2 right-2 w-5 h-5 rounded-full bg-violet-500 flex items-center justify-center"
                      >
                        <Check className="w-3 h-3 text-white" />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>
            
            <div className="flex justify-between pt-4">
              <Button variant="ghost" onClick={handleBack} className="text-slate-400">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button onClick={handleNext} className="bg-violet-600 hover:bg-violet-500">
                Continue
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        );

      case 'tone':
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-white mb-2">Choose Your Style</h2>
              <p className="text-sm text-slate-400">How would you like your readings?</p>
            </div>
            
            <div className="space-y-3">
              {toneOptions.map((option) => {
                const isSelected = formData.tone === option.value;
                return (
                  <motion.button
                    key={option.value}
                    onClick={() => setFormData({ ...formData, tone: option.value })}
                    className={`w-full p-4 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-violet-500/20 border-violet-500/50'
                        : 'bg-slate-900/50 border-white/10 hover:border-white/20'
                    }`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className={`font-medium ${isSelected ? 'text-violet-200' : 'text-slate-300'}`}>
                          {option.label}
                        </div>
                        <div className="text-sm text-slate-500">{option.description}</div>
                      </div>
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center"
                        >
                          <Check className="w-4 h-4 text-white" />
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
            
            <div className="flex justify-between pt-4">
              <Button variant="ghost" onClick={handleBack} className="text-slate-400">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button onClick={handleNext} className="bg-violet-600 hover:bg-violet-500">
                Continue
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        );

      case 'complete':
        return (
          <div className="text-center py-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center"
            >
              <Check className="w-10 h-10 text-white" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white mb-3">
              You're All Set!
            </h2>
            <p className="text-slate-400 max-w-sm mx-auto mb-6">
              Your cosmic profile is ready. Let's explore what the universe has in store for you!
            </p>
            <Button onClick={handleComplete} className="bg-violet-600 hover:bg-violet-500">
              <Sparkles className="w-4 h-4 mr-2" />
              Begin Your Journey
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm"
        onClick={handleSkip}
      />
      
      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-slate-900 rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
      >
        {/* Progress bar */}
        <div className="h-1 bg-slate-800">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        
        {/* Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
