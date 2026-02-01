/**
 * TarotSection - Tarot reading interface
 * Allows users to draw cards and receive AI interpretations
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Shuffle, Lock, RotateCcw, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TarotCard, CardDeck } from '@/components/TarotCard';
import { useProfile, useSubscription, useReadingsStore, useUIStore } from '@/store';
import { fullTarotDeck, spreadPositionDescriptions } from '@/data/tarotCards';
import { generateMockTarotReading } from '@/data/prompts';
import type { TarotReading, SpreadType, DrawnCard } from '@/types';

const spreadTypes: { value: SpreadType; label: string; cards: number; tier: 'free' | 'premium' }[] = [
  { value: 'single', label: 'Daily Card', cards: 1, tier: 'free' },
  { value: 'three_card', label: 'Past/Present/Future', cards: 3, tier: 'free' },
  { value: 'celtic_cross', label: 'Celtic Cross', cards: 10, tier: 'premium' },
  { value: 'relationship', label: 'Relationship', cards: 6, tier: 'premium' },
  { value: 'career_path', label: 'Career Path', cards: 5, tier: 'premium' }
];

export function TarotSection() {
  const [activeSpread, setActiveSpread] = useState<SpreadType>('single');
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [reading, setReading] = useState<TarotReading | null>(null);
  const [showInterpretation, setShowInterpretation] = useState(false);
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
  
  const { profile } = useProfile();
  const { checkFeatureAccess } = useSubscription();
  const addTarotReading = useReadingsStore((state) => state.addTarotReading);
  const setSubscriptionModalOpen = useUIStore((state) => state.setSubscriptionModalOpen);

  const tone = profile?.tonePreference || 'mystical';

  const handleDrawCards = async () => {
    const spreadConfig = spreadTypes.find(s => s.value === activeSpread);
    
    if (!spreadConfig) return;
    
    // Check access
    if (!checkFeatureAccess(spreadConfig.tier)) {
      setSubscriptionModalOpen(true);
      return;
    }

    setIsDrawing(true);
    setDrawnCards([]);
    setFlippedCards(new Set());
    setShowInterpretation(false);
    
    // Shuffle animation delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Draw random cards
    const shuffled = [...fullTarotDeck].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, spreadConfig.cards);
    
    const cards: DrawnCard[] = selected.map((card, index) => ({
      card,
      position: index,
      isReversed: Math.random() > 0.7, // 30% chance of reversed
      meaning: '' // Will be filled by AI
    }));
    
    setDrawnCards(cards);
    setIsDrawing(false);
    
    // Auto-flip cards with delay
    cards.forEach((_, index) => {
      setTimeout(() => {
        setFlippedCards(prev => new Set([...prev, index]));
      }, 500 + index * 800);
    });
    
    // Generate interpretation after all cards are flipped
    setTimeout(async () => {
      const mockInterpretation = generateMockTarotReading(activeSpread, tone);
      
      const tarotReading: TarotReading = {
        id: `tarot-${Date.now()}`,
        userId: profile?.userId || 'guest',
        spreadType: activeSpread,
        cards: cards.map((c, i) => ({
          ...c,
          meaning: mockInterpretation.positions[i]?.meaning || c.card.uprightMeaning
        })),
        interpretation: {
          overall: mockInterpretation.overall,
          positions: mockInterpretation.positions,
          advice: mockInterpretation.advice,
          outcome: mockInterpretation.outcome
        },
        createdAt: new Date(),
        isPremium: spreadConfig.tier !== 'free'
      };
      
      setReading(tarotReading);
      addTarotReading(tarotReading);
      setShowInterpretation(true);
    }, 500 + cards.length * 800 + 500);
  };

  const handleReset = () => {
    setDrawnCards([]);
    setReading(null);
    setShowInterpretation(false);
    setFlippedCards(new Set());
  };

  const spreadConfig = spreadTypes.find(s => s.value === activeSpread);
  const positions = spreadPositionDescriptions[activeSpread];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              Tarot Reading
            </span>
          </h1>
          <p className="text-slate-400">
            Draw cards and receive AI-powered interpretations of their cosmic messages
          </p>
        </motion.div>

        {/* Spread selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Tabs value={activeSpread} onValueChange={(v) => setActiveSpread(v as SpreadType)}>
            <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent">
              {spreadTypes.map((spread) => {
                const hasAccess = checkFeatureAccess(spread.tier);
                return (
                  <TabsTrigger
                    key={spread.value}
                    value={spread.value}
                    disabled={!hasAccess}
                    className="data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-200 data-[state=active]:border-violet-500/50 border border-white/5 bg-slate-900/50 px-4 py-2"
                  >
                    {spread.label}
                    <span className="ml-2 text-xs opacity-50">({spread.cards})</span>
                    {!hasAccess && <Lock className="w-3 h-3 ml-1 inline opacity-50" />}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Main content area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative min-h-[500px]"
        >
          <AnimatePresence mode="wait">
            {!drawnCards.length ? (
              // Initial state - show deck
              <motion.div
                key="deck"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20"
              >
                <CardDeck
                  count={78}
                  onDraw={handleDrawCards}
                  className="mb-8"
                />
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    size="lg"
                    onClick={handleDrawCards}
                    disabled={isDrawing}
                    className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500"
                  >
                    {isDrawing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Shuffle className="w-5 h-5 mr-2" />
                        </motion.div>
                        Shuffling...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 mr-2" />
                        Draw {spreadConfig?.cards} Card{spreadConfig?.cards !== 1 ? 's' : ''}
                      </>
                    )}
                  </Button>
                </motion.div>
                
                <p className="mt-4 text-sm text-slate-500">
                  {positions[0]} - Focus on your question while drawing
                </p>
              </motion.div>
            ) : (
              // Cards drawn state
              <motion.div
                key="reading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-8"
              >
                {/* Cards display */}
                <div className="flex flex-wrap justify-center gap-6">
                  {drawnCards.map((drawnCard, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center"
                    >
                      <TarotCard
                        card={drawnCard.card}
                        isReversed={drawnCard.isReversed}
                        isFlipped={flippedCards.has(index)}
                        size="md"
                        animate={false}
                      />
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: flippedCards.has(index) ? 1 : 0 }}
                        className="mt-3"
                      >
                        <p className="text-xs text-slate-500 uppercase tracking-wider">
                          {positions[index]}
                        </p>
                        <p className="text-sm font-medium text-slate-300">
                          {drawnCard.card.name}
                          {drawnCard.isReversed && (
                            <span className="text-slate-500 ml-1">(Reversed)</span>
                          )}
                        </p>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>

                {/* Interpretation */}
                <AnimatePresence>
                  {showInterpretation && reading && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="max-w-3xl mx-auto"
                    >
                      <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-violet-400" />
                          Your Reading
                        </h3>
                        
                        <div className="space-y-6">
                          <div>
                            <h4 className="text-sm font-medium text-violet-300 mb-2">Overall Message</h4>
                            <p className="text-slate-300">{reading.interpretation.overall}</p>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {reading.interpretation.positions.map((pos, i) => (
                              <div key={i} className="p-4 rounded-xl bg-white/5">
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                                  {pos.title}
                                </p>
                                <p className="text-sm text-slate-300">{pos.meaning}</p>
                              </div>
                            ))}
                          </div>
                          
                          <div className="p-4 rounded-xl bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20">
                            <h4 className="text-sm font-medium text-violet-300 mb-2">Advice</h4>
                            <p className="text-slate-300">{reading.interpretation.advice}</p>
                          </div>
                          
                          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                            <h4 className="text-sm font-medium text-amber-300 mb-2">Potential Outcome</h4>
                            <p className="text-slate-300">{reading.interpretation.outcome}</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Action buttons */}
                      <div className="flex justify-center gap-4 mt-6">
                        <Button
                          variant="outline"
                          onClick={handleReset}
                          className="border-white/10 hover:bg-white/5"
                        >
                          <RotateCcw className="w-4 h-4 mr-2" />
                          New Reading
                        </Button>
                        <Button
                          onClick={() => {}}
                          className="bg-violet-600 hover:bg-violet-500"
                        >
                          Save Reading
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Spread info */}
        {!drawnCards.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-12 max-w-2xl mx-auto"
          >
            <div className="p-6 rounded-2xl bg-slate-900/30 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-4">
                About {spreadConfig?.label}
              </h3>
              <div className="space-y-2">
                {positions.map((pos: string, i: number) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center text-xs text-violet-300 flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-slate-400">{pos}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
