/**
 * MysticAI - Main Application Component
 * =====================================
 * Root component that orchestrates all sections and global UI elements
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MysticalBackground } from '@/components/MysticalBackground';
import { Navigation } from '@/components/Navigation';
import { OnboardingModal } from '@/components/OnboardingModal';
import { SubscriptionModal } from '@/components/SubscriptionModal';
import { HomeSection } from '@/sections/HomeSection';
import { HoroscopeSection } from '@/sections/HoroscopeSection';
import { TarotSection } from '@/sections/TarotSection';
import { ProfileSection } from '@/sections/ProfileSection';
import { AdminSection } from '@/sections/AdminSection';
import { useUIStore, useUserStore } from '@/store';
import { Sparkles } from 'lucide-react';

// Loading screen component
function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950"
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 mx-auto mb-4"
        >
          <Sparkles className="w-16 h-16 text-violet-500" />
        </motion.div>
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-slate-400"
        >
          Aligning the stars...
        </motion.p>
      </div>
    </motion.div>
  );
}

// Main app content
function AppContent() {
  const currentSection = useUIStore((state) => state.currentSection);
  const setCurrentSection = useUIStore((state) => state.setCurrentSection);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  const isGuest = useUserStore((state) => state.isGuest);

  // Render current section
  const renderSection = () => {
    switch (currentSection) {
      case 'home':
        return <HomeSection />;
      case 'horoscope':
        return isAuthenticated || isGuest ? <HoroscopeSection /> : <HomeSection />;
      case 'tarot':
        return isAuthenticated || isGuest ? <TarotSection /> : <HomeSection />;
      case 'profile':
        return isAuthenticated || isGuest ? <ProfileSection /> : <HomeSection />;
      case 'admin':
        return <AdminSection />;
      default:
        return <HomeSection />;
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Mystical background */}
      <MysticalBackground />
      
      {/* Navigation */}
      <Navigation 
        currentSection={currentSection} 
        onSectionChange={setCurrentSection} 
      />
      
      {/* Main content */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </main>
      
      {/* Modals */}
      <OnboardingModal />
      <SubscriptionModal />
      
      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-400" />
            <span className="text-slate-400">MysticAI</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <button 
              onClick={() => setCurrentSection('home')}
              className="hover:text-slate-300 transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentSection('horoscope')}
              className="hover:text-slate-300 transition-colors"
            >
              Horoscope
            </button>
            <button 
              onClick={() => setCurrentSection('tarot')}
              className="hover:text-slate-300 transition-colors"
            >
              Tarot
            </button>
            <button 
              onClick={() => setCurrentSection('admin')}
              className="hover:text-slate-300 transition-colors"
            >
              Admin
            </button>
          </div>
          <p className="text-xs text-slate-600">
            © 2024 MysticAI. For entertainment purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
}

// Main App component
function App() {
  const [isLoading, setIsLoading] = useState(true);
  
  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>
      
      {!isLoading && <AppContent />}
    </>
  );
}

export default App;
