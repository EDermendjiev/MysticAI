/**
 * SubscriptionModal - Premium upgrade modal
 * Displays pricing tiers and handles upgrade flow
 */

import { motion } from 'framer-motion';
import { 
  X, 
  Check, 
  Crown, 
  Sparkles, 
  Star,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUIStore, useSubscriptionStore } from '@/store';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'forever',
    description: 'Basic cosmic guidance',
    icon: Star,
    features: [
      'Daily horoscope',
      'Weekly horoscope',
      'Daily tarot card',
      '3-card tarot spread',
      'Basic zodiac info'
    ],
    notIncluded: [
      'Monthly horoscope',
      'Advanced tarot spreads',
      'Personalized AI tone',
      'Reading history',
      'Priority support'
    ],
    cta: 'Current Plan',
    popular: false
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 9.99,
    period: 'month',
    description: 'Unlock deeper insights',
    icon: Crown,
    features: [
      'Everything in Free',
      'Monthly horoscope',
      'Celtic Cross spread',
      'Relationship spread',
      'Career path spread',
      'Personalized AI tone',
      'Reading history (30 days)',
      'Export readings'
    ],
    notIncluded: [
      'Yearly horoscope',
      'Unlimited history',
      'API access'
    ],
    cta: 'Upgrade to Premium',
    popular: true
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 19.99,
    period: 'month',
    description: 'For the cosmic explorer',
    icon: Zap,
    features: [
      'Everything in Premium',
      'Yearly horoscope',
      'Unlimited reading history',
      'Advanced AI interpretations',
      'Priority support',
      'Early access to features',
      'Custom spread creation',
      'Birth chart analysis'
    ],
    notIncluded: [],
    cta: 'Go Pro',
    popular: false
  }
];

export function SubscriptionModal() {
  const isOpen = useUIStore((state) => state.isSubscriptionModalOpen);
  const setOpen = useUIStore((state) => state.setSubscriptionModalOpen);
  const currentTier = useSubscriptionStore((state) => state.subscription.tier);
  const upgradeToPremium = useSubscriptionStore((state) => state.upgradeToPremium);
  const upgradeToPro = useSubscriptionStore((state) => state.upgradeToPro);

  const handleUpgrade = (planId: string) => {
    if (planId === 'premium') {
      upgradeToPremium();
    } else if (planId === 'pro') {
      upgradeToPro();
    }
    setOpen(false);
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
        onClick={() => setOpen(false)}
      />
      
      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-auto bg-slate-900 rounded-2xl border border-white/10 shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-slate-900/95 backdrop-blur-sm border-b border-white/5">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-violet-400" />
              Unlock Cosmic Wisdom
            </h2>
            <p className="text-slate-400 mt-1">
              Choose the plan that aligns with your spiritual journey
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(false)}
            className="text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Plans */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const isCurrentPlan = currentTier === plan.id;
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl border overflow-hidden ${
                  plan.popular
                    ? 'border-violet-500/50 bg-gradient-to-b from-violet-500/10 to-slate-900'
                    : 'border-white/10 bg-slate-900/50'
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-center">
                    <span className="text-xs font-semibold text-white uppercase tracking-wider">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className={`p-6 ${plan.popular ? 'pt-14' : ''}`}>
                  {/* Plan header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      plan.popular
                        ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500'
                        : 'bg-slate-800'
                    }`}>
                      <Icon className={`w-6 h-6 ${plan.popular ? 'text-white' : 'text-slate-400'}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                      <p className="text-sm text-slate-400">{plan.description}</p>
                    </div>
                  </div>
                  
                  {/* Price */}
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-slate-400">/{plan.period}</span>
                  </div>
                  
                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    <p className="text-sm font-medium text-slate-300">Included:</p>
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-300">{feature}</span>
                      </div>
                    ))}
                    
                    {plan.notIncluded.length > 0 && (
                      <>
                        <p className="text-sm font-medium text-slate-500 mt-4">Not included:</p>
                        {plan.notIncluded.map((feature, i) => (
                          <div key={i} className="flex items-start gap-2 opacity-50">
                            <X className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-500">{feature}</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                  
                  {/* CTA */}
                  <Button
                    onClick={() => handleUpgrade(plan.id)}
                    disabled={isCurrentPlan}
                    className={`w-full ${
                      isCurrentPlan
                        ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                        : plan.popular
                          ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white'
                          : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    {isCurrentPlan ? 'Current Plan' : plan.cta}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-white/5 text-center">
          <p className="text-sm text-slate-500">
            All plans include secure payment processing. Cancel anytime.
          </p>
          <p className="text-xs text-slate-600 mt-2">
            * This is a demo application. No actual charges will be processed.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
