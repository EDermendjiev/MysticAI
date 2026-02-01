/**
 * ProfileSection - User profile management
 * Allows users to view and edit their profile settings
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Sparkles, 
  Edit2, 
  Save,
  Crown,
  Zap,
  Star,
  Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useProfile, useSubscription, useUserStore, useUIStore } from '@/store';
import { zodiacData } from '@/data/zodiacData';
import { lifeFocusOptions, toneOptions } from '@/components/OnboardingModal';
import type { LifeFocus, ToneType } from '@/types';

export function ProfileSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState({
    name: '',
    birthDate: '',
    birthTime: '',
    birthPlace: '',
    lifeFocus: [] as LifeFocus[],
    tone: 'mystical' as ToneType
  });
  
  const { profile, setLifeFocus, setTonePreference, setBirthData } = useProfile();
  const { user } = useUserStore();
  const { tier, isPremium, isPro } = useSubscription();
  const setSubscriptionModalOpen = useUIStore((state) => state.setSubscriptionModalOpen);

  const handleEdit = () => {
    if (profile) {
      setEditedProfile({
        name: user?.name || '',
        birthDate: profile.birthDate ? profile.birthDate.toISOString().split('T')[0] : '',
        birthTime: profile.birthTime || '',
        birthPlace: profile.birthPlace || '',
        lifeFocus: profile.lifeFocus || [],
        tone: profile.tonePreference || 'mystical'
      });
    }
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editedProfile.birthDate) {
      setBirthData({
        birthDate: new Date(editedProfile.birthDate),
        birthTime: editedProfile.birthTime,
        birthPlace: editedProfile.birthPlace
      });
    }
    setLifeFocus(editedProfile.lifeFocus);
    setTonePreference(editedProfile.tone);
    setIsEditing(false);
  };

  const toggleLifeFocus = (focus: LifeFocus) => {
    const current = editedProfile.lifeFocus;
    if (current.includes(focus)) {
      setEditedProfile({ ...editedProfile, lifeFocus: current.filter(f => f !== focus) });
    } else {
      setEditedProfile({ ...editedProfile, lifeFocus: [...current, focus] });
    }
  };

  const signData = profile?.zodiacSign ? zodiacData[profile.zodiacSign] : null;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h1 className="text-3xl font-bold text-white">Your Profile</h1>
            <p className="text-slate-400">Manage your cosmic identity</p>
          </div>
          {!isEditing && (
            <Button
              variant="outline"
              onClick={handleEdit}
              className="border-white/10 hover:bg-white/5"
            >
              <Edit2 className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main profile card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Zodiac info */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20">
              <div className="flex items-start gap-6">
                {signData ? (
                  <>
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 flex items-center justify-center text-5xl border border-white/10">
                      {signData.symbol}
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-white mb-1">
                        {user?.name || 'Mystic Traveler'}
                      </h2>
                      <p className="text-violet-300 text-lg mb-2">
                        {signData.name} • {signData.dates}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 rounded-full bg-white/10 text-sm text-slate-300 capitalize">
                          {signData.element} Element
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/10 text-sm text-slate-300 capitalize">
                          {signData.modality}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/10 text-sm text-slate-300">
                          Ruled by {signData.rulingPlanet}
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center w-full py-8">
                    <Sparkles className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400">Complete your profile to see your zodiac details</p>
                  </div>
                )}
              </div>
            </div>

            {/* Birth details */}
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-violet-400" />
                Birth Details
              </h3>
              
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <Label className="text-slate-300">Birth Date</Label>
                    <Input
                      type="date"
                      value={editedProfile.birthDate}
                      onChange={(e) => setEditedProfile({ ...editedProfile, birthDate: e.target.value })}
                      className="mt-2 bg-slate-900 border-white/10 text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-slate-300">Birth Time (optional)</Label>
                      <Input
                        type="time"
                        value={editedProfile.birthTime}
                        onChange={(e) => setEditedProfile({ ...editedProfile, birthTime: e.target.value })}
                        className="mt-2 bg-slate-900 border-white/10 text-white"
                      />
                    </div>
                    <div>
                      <Label className="text-slate-300">Birth Place (optional)</Label>
                      <Input
                        value={editedProfile.birthPlace}
                        onChange={(e) => setEditedProfile({ ...editedProfile, birthPlace: e.target.value })}
                        placeholder="City, Country"
                        className="mt-2 bg-slate-900 border-white/10 text-white"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Birth Date</p>
                    <p className="text-slate-300">
                      {profile?.birthDate ? profile.birthDate.toLocaleDateString() : 'Not set'}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Birth Time</p>
                    <p className="text-slate-300">{profile?.birthTime || 'Not set'}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Birth Place</p>
                    <p className="text-slate-300">{profile?.birthPlace || 'Not set'}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Preferences */}
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-400" />
                Preferences
              </h3>
              
              {isEditing ? (
                <div className="space-y-6">
                  <div>
                    <Label className="text-slate-300 mb-3 block">Life Focus Areas</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {lifeFocusOptions.map((option: typeof lifeFocusOptions[0]) => {
                        const isSelected = editedProfile.lifeFocus.includes(option.value);
                        return (
                          <button
                            key={option.value}
                            onClick={() => toggleLifeFocus(option.value)}
                            className={`p-3 rounded-xl border text-left transition-all ${
                              isSelected
                                ? 'bg-violet-500/20 border-violet-500/50'
                                : 'bg-slate-900 border-white/10 hover:border-white/20'
                            }`}
                          >
                            <span className="text-lg mr-2">{option.icon}</span>
                            <span className={isSelected ? 'text-violet-200' : 'text-slate-300'}>
                              {option.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-slate-300 mb-3 block">Reading Tone</Label>
                    <div className="space-y-2">
                      {toneOptions.map((option: typeof toneOptions[0]) => {
                        const isSelected = editedProfile.tone === option.value;
                        return (
                          <button
                            key={option.value}
                            onClick={() => setEditedProfile({ ...editedProfile, tone: option.value })}
                            className={`w-full p-3 rounded-xl border text-left transition-all ${
                              isSelected
                                ? 'bg-violet-500/20 border-violet-500/50'
                                : 'bg-slate-900 border-white/10 hover:border-white/20'
                            }`}
                          >
                            <div className={isSelected ? 'text-violet-200 font-medium' : 'text-slate-300'}>
                              {option.label}
                            </div>
                            <div className="text-sm text-slate-500">{option.description}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Life Focus</p>
                    <div className="flex flex-wrap gap-2">
                      {profile?.lifeFocus?.length ? (
                        profile.lifeFocus.map((focus) => {
                          const option = lifeFocusOptions.find((o: typeof lifeFocusOptions[0]) => o.value === focus);
                          return (
                            <span
                              key={focus}
                              className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-sm"
                            >
                              {option?.icon} {option?.label}
                            </span>
                          );
                        })
                      ) : (
                        <span className="text-slate-500">No focus areas selected</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Reading Tone</p>
                    <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-sm capitalize">
                      {profile?.tonePreference || 'Mystical'}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {isEditing && (
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 border-white/10"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-violet-600 hover:bg-violet-500"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Subscription card */}
            <div className={`p-6 rounded-2xl border ${
              isPro 
                ? 'bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/30' 
                : isPremium
                  ? 'bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border-violet-500/30'
                  : 'bg-slate-900/50 border-white/5'
            }`}>
              <div className="flex items-center gap-3 mb-4">
                {isPro ? (
                  <Zap className="w-6 h-6 text-amber-400" />
                ) : isPremium ? (
                  <Crown className="w-6 h-6 text-violet-400" />
                ) : (
                  <Star className="w-6 h-6 text-slate-400" />
                )}
                <div>
                  <h3 className="font-semibold text-white capitalize">{tier} Plan</h3>
                  <p className="text-sm text-slate-400">
                    {isPro ? 'All features unlocked' : isPremium ? 'Premium features active' : 'Free tier'}
                  </p>
                </div>
              </div>
              
              {!isPro && (
                <Button
                  onClick={() => setSubscriptionModalOpen(true)}
                  className={`w-full ${
                    isPremium
                      ? 'bg-amber-600 hover:bg-amber-500'
                      : 'bg-violet-600 hover:bg-violet-500'
                  }`}
                >
                  {isPremium ? 'Upgrade to Pro' : 'Upgrade Now'}
                </Button>
              )}
            </div>

            {/* Zodiac traits */}
            {signData && (
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5">
                <h3 className="font-semibold text-white mb-4">
                  {signData.name} Traits
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Strengths</p>
                    <div className="flex flex-wrap gap-1">
                      {signData.strengths.slice(0, 3).map((trait) => (
                        <span
                          key={trait}
                          className="px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Lucky Elements</p>
                    <div className="space-y-1 text-sm">
                      <p className="text-slate-400">
                        <span className="text-slate-500">Numbers:</span>{' '}
                        {signData.luckyNumbers.join(', ')}
                      </p>
                      <p className="text-slate-400">
                        <span className="text-slate-500">Colors:</span>{' '}
                        {signData.luckyColors.join(', ')}
                      </p>
                      <p className="text-slate-400">
                        <span className="text-slate-500">Stones:</span>{' '}
                        {signData.luckyStones.join(', ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
