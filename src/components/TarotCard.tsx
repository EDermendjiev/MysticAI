/**
 * TarotCard - Animated tarot card component
 * Renders individual cards with flip animation and mystical effects
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { TarotCard as TarotCardType } from '@/types';

interface TarotCardProps {
  card?: TarotCardType;
  isReversed?: boolean;
  isFlipped?: boolean;
  isBack?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  animate?: boolean;
}

const sizeClasses = {
  sm: 'w-24 h-36',
  md: 'w-32 h-48',
  lg: 'w-44 h-64'
};

// Card back pattern
function CardBack() {
  return (
    <div className="absolute inset-0 rounded-xl overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-950" />
      
      {/* Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 100 150">
          <defs>
            <pattern id="stars" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="0.5" fill="white" />
            </pattern>
            <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <rect width="100" height="150" fill="url(#stars)" />
          {/* Central mandala */}
          <g transform="translate(50, 75)">
            <circle r="25" fill="none" stroke="url(#gold-gradient)" strokeWidth="0.5" opacity="0.6" />
            <circle r="20" fill="none" stroke="url(#gold-gradient)" strokeWidth="0.3" opacity="0.5" />
            <circle r="15" fill="none" stroke="url(#gold-gradient)" strokeWidth="0.5" opacity="0.7" />
            {/* Star points */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <line
                key={i}
                x1="0"
                y1="-25"
                x2="0"
                y2="25"
                stroke="url(#gold-gradient)"
                strokeWidth="0.3"
                opacity="0.4"
                transform={`rotate(${angle})`}
              />
            ))}
            <circle r="5" fill="url(#gold-gradient)" opacity="0.3" />
          </g>
          {/* Corner decorations */}
          <path d="M5,5 L15,5 L15,15" fill="none" stroke="url(#gold-gradient)" strokeWidth="0.5" opacity="0.5" />
          <path d="M95,5 L85,5 L85,15" fill="none" stroke="url(#gold-gradient)" strokeWidth="0.5" opacity="0.5" />
          <path d="M5,145 L15,145 L15,135" fill="none" stroke="url(#gold-gradient)" strokeWidth="0.5" opacity="0.5" />
          <path d="M95,145 L85,145 L85,135" fill="none" stroke="url(#gold-gradient)" strokeWidth="0.5" opacity="0.5" />
        </svg>
      </div>
      
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />
      
      {/* Border glow */}
      <div className="absolute inset-0 rounded-xl border-2 border-amber-500/30" />
    </div>
  );
}

// Card face content
function CardFace({ card, isReversed }: { card: TarotCardType; isReversed?: boolean }) {
  const getElementColor = (element: string) => {
    const colors: Record<string, string> = {
      Fire: 'from-orange-500 to-red-600',
      Water: 'from-blue-500 to-cyan-600',
      Air: 'from-yellow-400 to-amber-500',
      Earth: 'from-emerald-500 to-green-600'
    };
    return colors[element] || 'from-violet-500 to-purple-600';
  };

  const getSuitIcon = (suit?: string) => {
    switch (suit) {
      case 'cups': return '🏆';
      case 'pentacles': return '💰';
      case 'swords': return '⚔️';
      case 'wands': return '🔥';
      default: return '⭐';
    }
  };

  return (
    <div className={`absolute inset-0 rounded-xl overflow-hidden ${isReversed ? 'rotate-180' : ''}`}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950" />
      
      {/* Header with element color */}
      <div className={`h-2 bg-gradient-to-r ${getElementColor(card.element)}`} />
      
      {/* Content */}
      <div className="relative h-full p-3 flex flex-col">
        {/* Card number and suit */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-400">
            {card.arcana === 'major' ? `0${card.number}`.slice(-2) : card.number}
          </span>
          <span className="text-lg">{getSuitIcon(card.suit)}</span>
        </div>
        
        {/* Card illustration placeholder */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative w-full aspect-square max-w-[80%]">
            {/* Mystical symbol based on card */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${getElementColor(card.element)} opacity-20 blur-xl`} />
            </div>
            <div className="relative flex items-center justify-center h-full">
              <span className="text-4xl">
                {card.arcana === 'major' ? '🔮' : getSuitIcon(card.suit)}
              </span>
            </div>
            {/* Card name overlay */}
            <div className="absolute bottom-0 left-0 right-0 text-center">
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">
                {card.name}
              </span>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="mt-auto pt-2 border-t border-white/10">
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span>{card.element}</span>
            {card.planet && <span>{card.planet}</span>}
          </div>
        </div>
      </div>
      
      {/* Border */}
      <div className="absolute inset-0 rounded-xl border border-white/10" />
    </div>
  );
}

export function TarotCard({
  card,
  isReversed = false,
  isFlipped = false,
  isBack = false,
  onClick,
  size = 'md',
  className = '',
  animate = true
}: TarotCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const cardVariants = {
    initial: { rotateY: isFlipped ? 180 : 0, scale: 1 },
    hover: { scale: animate ? 1.05 : 1 },
    tap: { scale: 0.98 }
  };

  return (
    <motion.div
      className={`relative cursor-pointer ${sizeClasses[size]} ${className}`}
      style={{ perspective: 1000 }}
      variants={cardVariants}
      initial="initial"
      whileHover={animate ? "hover" : undefined}
      whileTap="tap"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
      >
        {/* Front (Card Back when face down) */}
        <div 
          className="absolute inset-0"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <CardBack />
        </div>
        
        {/* Back (Card Face when flipped) */}
        <div 
          className="absolute inset-0"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          {card && !isBack ? (
            <CardFace card={card} isReversed={isReversed} />
          ) : (
            <CardBack />
          )}
        </div>
      </motion.div>
      
      {/* Glow effect on hover */}
      {animate && (
        <motion.div
          className="absolute -inset-2 rounded-2xl bg-violet-500/20 blur-xl -z-10"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </motion.div>
  );
}

// Card deck component
interface CardDeckProps {
  count?: number;
  onDraw?: () => void;
  className?: string;
}

export function CardDeck({ count = 78, onDraw, className = '' }: CardDeckProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onDraw}
    >
      {/* Stacked cards effect */}
      {[...Array(Math.min(5, count))].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            top: i * -2,
            left: i * 1,
            zIndex: 5 - i
          }}
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.2,
            ease: 'easeInOut'
          }}
        >
          <TarotCard size="md" isBack animate={false} />
        </motion.div>
      ))}
      
      {/* Main top card */}
      <div className="relative z-10">
        <TarotCard size="md" isBack />
      </div>
      
      {/* Count badge */}
      <div className="absolute -bottom-2 -right-2 z-20 px-2 py-1 rounded-full bg-violet-600 text-white text-xs font-bold">
        {count}
      </div>
    </motion.div>
  );
}
