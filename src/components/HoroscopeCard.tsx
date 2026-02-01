/**
 * HoroscopeCard - Display component for horoscope readings
 * Shows daily/weekly/monthly horoscope with mystical styling
 */

import { motion } from 'framer-motion';
import { 
  Heart, 
  Briefcase, 
  DollarSign, 
  Activity, 
  Sparkles,
  ChevronRight,
  Calendar
} from 'lucide-react';
import type { Horoscope, HoroscopeType, ZodiacSign } from '@/types';
import { zodiacData } from '@/data/zodiacData';
import { Button } from '@/components/ui/button';

interface HoroscopeCardProps {
  horoscope?: Horoscope;
  zodiacSign?: ZodiacSign;
  type?: HoroscopeType;
  onGenerate?: () => void;
  isLoading?: boolean;
  className?: string;
}

const typeLabels: Record<HoroscopeType, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
  yearly: 'Yearly'
};

const typeGradients: Record<HoroscopeType, string> = {
  daily: 'from-violet-500/20 to-indigo-500/20',
  weekly: 'from-fuchsia-500/20 to-pink-500/20',
  monthly: 'from-amber-500/20 to-orange-500/20',
  yearly: 'from-emerald-500/20 to-teal-500/20'
};

const typeBorders: Record<HoroscopeType, string> = {
  daily: 'border-violet-500/30',
  weekly: 'border-fuchsia-500/30',
  monthly: 'border-amber-500/30',
  yearly: 'border-emerald-500/30'
};

export function HoroscopeCard({
  horoscope,
  zodiacSign,
  type = 'daily',
  onGenerate,
  isLoading,
  className = ''
}: HoroscopeCardProps) {
  const sign = horoscope?.zodiacSign || zodiacSign;
  const signData = sign ? zodiacData[sign] : null;

  if (!horoscope) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative overflow-hidden rounded-2xl border ${typeBorders[type]} bg-gradient-to-br ${typeGradients[type]} backdrop-blur-sm p-6 ${className}`}
      >
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
            <Calendar className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-200 mb-2">
            No {typeLabels[type]} Horoscope Yet
          </h3>
          <p className="text-sm text-slate-400 mb-4 max-w-xs mx-auto">
            Let the stars align and reveal your cosmic guidance for {typeLabels[type].toLowerCase()}.
          </p>
          <Button
            onClick={onGenerate}
            disabled={isLoading}
            className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500"
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-4 h-4 mr-2" />
              </motion.div>
            ) : (
              <Sparkles className="w-4 h-4 mr-2" />
            )}
            Generate {typeLabels[type]}
          </Button>
        </div>
      </motion.div>
    );
  }

  const sections = [
    { key: 'love', label: 'Love', icon: Heart, color: 'text-pink-400', bgColor: 'bg-pink-500/10' },
    { key: 'career', label: 'Career', icon: Briefcase, color: 'text-blue-400', bgColor: 'bg-blue-500/10' },
    { key: 'money', label: 'Money', icon: DollarSign, color: 'text-emerald-400', bgColor: 'bg-emerald-500/10' },
    { key: 'health', label: 'Health', icon: Activity, color: 'text-amber-400', bgColor: 'bg-amber-500/10' },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-2xl border ${typeBorders[type]} bg-gradient-to-br ${typeGradients[type]} backdrop-blur-sm ${className}`}
    >
      {/* Header */}
      <div className="relative p-6 border-b border-white/5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            {signData && (
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 flex items-center justify-center text-3xl border border-white/10">
                {signData.symbol}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white capitalize">
                  {signData?.name}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-white/10 text-slate-300">
                  {typeLabels[type]}
                </span>
              </div>
              <p className="text-sm text-slate-400">
                {signData?.dates}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Element</p>
            <p className="text-sm text-slate-300 capitalize">{signData?.element}</p>
          </div>
        </div>
        
        {/* Overview */}
        <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/5">
          <p className="text-slate-200 leading-relaxed">
            {horoscope.content.overview}
          </p>
        </div>
      </div>

      {/* Content sections */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((section, index) => {
          const Icon = section.icon;
          const content = horoscope.content[section.key as keyof typeof horoscope.content];
          
          return (
            <motion.div
              key={section.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-slate-950/50 border border-white/5"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-lg ${section.bgColor} flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${section.color}`} />
                </div>
                <h3 className="font-semibold text-slate-200">{section.label}</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                {content as string}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Advice & Affirmation */}
      <div className="px-6 pb-6 space-y-4">
        <div className="p-4 rounded-xl bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <h3 className="font-semibold text-violet-200">Cosmic Advice</h3>
          </div>
          <p className="text-sm text-slate-300">{horoscope.content.advice}</p>
        </div>
        
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="font-semibold text-amber-200">Daily Affirmation</h3>
          </div>
          <p className="text-sm text-slate-300 italic">"{horoscope.content.affirmation}"</p>
        </div>
      </div>

      {/* Lucky elements */}
      <div className="px-6 pb-6">
        <div className="flex flex-wrap gap-3">
          <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10">
            <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Lucky Numbers</span>
            <span className="text-sm font-medium text-slate-200">
              {horoscope.lucky.numbers.join(', ')}
            </span>
          </div>
          <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10">
            <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Colors</span>
            <span className="text-sm font-medium text-slate-200">
              {horoscope.lucky.colors.join(', ')}
            </span>
          </div>
          <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10">
            <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Stones</span>
            <span className="text-sm font-medium text-slate-200">
              {horoscope.lucky.stones.join(', ')}
            </span>
          </div>
        </div>
      </div>

      {/* Regenerate button */}
      <div className="px-6 pb-6">
        <Button
          variant="outline"
          onClick={onGenerate}
          disabled={isLoading}
          className="w-full border-white/10 hover:bg-white/5 text-slate-400 hover:text-slate-200"
        >
          {isLoading ? 'Consulting the stars...' : 'Get Fresh Reading'}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
}
