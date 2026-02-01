/**
 * HomeSection - Landing page and welcome screen
 * Introduces users to MysticAI with beautiful animations
 */

import { motion } from 'framer-motion';
import { Sparkles, Stars, LayoutGrid, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUIStore, useUserStore } from '@/store';

export function HomeSection() {
  const setOnboardingOpen = useUIStore((state) => state.setOnboardingOpen);
  const enableGuestMode = useUserStore((state) => state.enableGuestMode);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  const isGuest = useUserStore((state) => state.isGuest);

  const handleGetStarted = () => {
    setOnboardingOpen(true);
  };

  const handleGuestMode = () => {
    enableGuestMode();
  };

  // If user is already logged in, show welcome back
  if (isAuthenticated || isGuest) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10 }}
            className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 flex items-center justify-center"
          >
            <Sparkles className="w-12 h-12 text-white" />
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Welcome Back,{' '}
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              Mystic Traveler
            </span>
          </h1>
          
          <p className="text-lg text-slate-400 mb-8">
            The cosmos has been waiting for your return. What guidance do you seek today?
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                onClick={() => {}}
                className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white px-8"
              >
                <Stars className="w-5 h-5 mr-2" />
                View Your Horoscope
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {}}
                className="border-white/20 text-slate-300 hover:bg-white/5 hover:text-white px-8"
              >
                <LayoutGrid className="w-5 h-5 mr-2" />
                Draw Tarot Cards
              </Button>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-violet-400/30"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Landing page for new users
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl"
        >
          {/* Logo animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 15, stiffness: 100 }}
            className="relative w-32 h-32 mx-auto mb-10"
          >
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{ filter: 'blur(20px)', opacity: 0.5 }}
            />
            <div className="relative w-full h-full rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 flex items-center justify-center">
              <Sparkles className="w-16 h-16 text-white" />
            </div>
            
            {/* Orbiting elements */}
            {[0, 120, 240].map((angle, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 rounded-full bg-white"
                style={{
                  top: '50%',
                  left: '50%',
                  marginLeft: -8,
                  marginTop: -8
                }}
                animate={{
                  x: Math.cos((angle * Math.PI) / 180) * 80,
                  y: Math.sin((angle * Math.PI) / 180) * 80
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: i * 2.67
                }}
              />
            ))}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Discover Your{' '}
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              Cosmic Path
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-slate-400 mb-10 max-w-xl mx-auto"
          >
            AI-powered horoscopes and tarot readings personalized to your unique celestial blueprint
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                onClick={handleGetStarted}
                className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white px-8 py-6 text-lg"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Start Your Journey
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="outline"
                onClick={handleGuestMode}
                className="border-white/20 text-slate-300 hover:bg-white/5 hover:text-white px-8 py-6 text-lg"
              >
                Continue as Guest
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Cosmic Guidance at Your Fingertips</h2>
            <p className="text-slate-400">Explore the mysteries of the universe with our powerful features</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Stars,
                title: 'Personalized Horoscopes',
                description: 'Daily, weekly, and monthly readings tailored to your zodiac sign and birth chart',
                color: 'from-violet-500 to-indigo-500'
              },
              {
                icon: LayoutGrid,
                title: 'AI Tarot Readings',
                description: 'Draw cards and receive insightful interpretations powered by advanced AI',
                color: 'from-fuchsia-500 to-pink-500'
              },
              {
                icon: Sparkles,
                title: 'Celestial Insights',
                description: 'Understand how planetary movements influence your life and decisions',
                color: 'from-amber-500 to-orange-500'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 hover:border-white/10 transition-colors"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center p-10 rounded-3xl bg-gradient-to-br from-violet-500/10 via-fuchsia-500/10 to-pink-500/10 border border-white/10"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Unlock Your Cosmic Potential?</h2>
          <p className="text-slate-400 mb-8">
            Join thousands of seekers who trust MysticAI for their daily celestial guidance
          </p>
          <Button
            size="lg"
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white px-8"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Begin Your Journey
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
