/**
 * AdminSection - Admin dashboard for managing the application
 * Features: prompt management, feature flags, usage metrics
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, 
  MessageSquare, 
  ToggleRight, 
  BarChart3, 
  Users, 
  CreditCard,
  Sparkles,
  Save,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { useAdminStore } from '@/store';
import { HOROSCOPE_SYSTEM_PROMPT, TAROT_SYSTEM_PROMPT } from '@/data/prompts';

// Mock metrics data
const mockMetrics = {
  totalUsers: 1247,
  activeUsers: 892,
  premiumUsers: 156,
  dailyHoroscopes: 3421,
  tarotReadings: 1876,
  revenue: 2847.44,
  conversionRate: 12.5
};

export function AdminSection() {
  const [activeTab, setActiveTab] = useState('prompts');
  const [horoscopePrompt, setHoroscopePrompt] = useState(HOROSCOPE_SYSTEM_PROMPT);
  const [tarotPrompt, setTarotPrompt] = useState(TAROT_SYSTEM_PROMPT);
  
  const featureFlags = useAdminStore((state) => state.featureFlags);
  const toggleFeature = useAdminStore((state) => state.toggleFeature);

  const handleSavePrompts = () => {
    // In a real app, this would save to the backend
    alert('Prompts saved successfully!');
  };

  const handleResetPrompts = () => {
    setHoroscopePrompt(HOROSCOPE_SYSTEM_PROMPT);
    setTarotPrompt(TAROT_SYSTEM_PROMPT);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Settings className="w-8 h-8 text-violet-400" />
            Admin Dashboard
          </h1>
          <p className="text-slate-400">
            Manage prompts, features, and monitor application metrics
          </p>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-4 bg-slate-900/50 border border-white/5 mb-8">
            <TabsTrigger value="prompts" className="data-[state=active]:bg-violet-500/20">
              <MessageSquare className="w-4 h-4 mr-2" />
              Prompts
            </TabsTrigger>
            <TabsTrigger value="features" className="data-[state=active]:bg-violet-500/20">
              <ToggleRight className="w-4 h-4 mr-2" />
              Features
            </TabsTrigger>
            <TabsTrigger value="metrics" className="data-[state=active]:bg-violet-500/20">
              <BarChart3 className="w-4 h-4 mr-2" />
              Metrics
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-violet-500/20">
              <Users className="w-4 h-4 mr-2" />
              Users
            </TabsTrigger>
          </TabsList>

          {/* Prompts Tab */}
          <TabsContent value="prompts">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Horoscope System Prompt</h3>
                    <p className="text-sm text-slate-400">
                      Defines the AI personality and constraints for horoscope generation
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleResetPrompts}
                      className="border-white/10"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleSavePrompts}
                      className="bg-violet-600 hover:bg-violet-500"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </div>
                <Textarea
                  value={horoscopePrompt}
                  onChange={(e) => setHoroscopePrompt(e.target.value)}
                  className="min-h-[200px] bg-slate-950 border-white/10 text-slate-300 font-mono text-sm"
                />
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Tarot System Prompt</h3>
                    <p className="text-sm text-slate-400">
                      Defines the AI personality for tarot interpretations
                    </p>
                  </div>
                </div>
                <Textarea
                  value={tarotPrompt}
                  onChange={(e) => setTarotPrompt(e.target.value)}
                  className="min-h-[200px] bg-slate-950 border-white/10 text-slate-300 font-mono text-sm"
                />
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-4">Prompt Variables</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { name: '{{zodiacSign}}', desc: 'User\'s zodiac sign' },
                    { name: '{{tone}}', desc: 'Preferred tone' },
                    { name: '{{type}}', desc: 'Horoscope type' },
                    { name: '{{focus}}', desc: 'Life focus areas' },
                    { name: '{{cards}}', desc: 'Drawn cards' },
                    { name: '{{spread}}', desc: 'Spread type' },
                    { name: '{{question}}', desc: 'User\'s question' },
                    { name: '{{history}}', desc: 'Recent themes' }
                  ].map((variable) => (
                    <div
                      key={variable.name}
                      className="p-3 rounded-lg bg-slate-950 border border-white/5"
                    >
                      <code className="text-violet-400 text-sm">{variable.name}</code>
                      <p className="text-xs text-slate-500 mt-1">{variable.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </TabsContent>

          {/* Features Tab */}
          <TabsContent value="features">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl bg-slate-900/50 border border-white/5"
            >
              <h3 className="text-lg font-semibold text-white mb-6">Feature Flags</h3>
              <div className="space-y-4">
                {Object.entries(featureFlags).map(([feature, enabled]) => (
                  <div
                    key={feature}
                    className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-white/5"
                  >
                    <div>
                      <p className="font-medium text-slate-200 capitalize">
                        {feature.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                      <p className="text-sm text-slate-500">
                        {enabled ? 'Enabled' : 'Disabled'}
                      </p>
                    </div>
                    <Switch
                      checked={enabled}
                      onCheckedChange={() => toggleFeature(feature)}
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Metrics Tab */}
          <TabsContent value="metrics">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Key metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Users', value: mockMetrics.totalUsers, icon: Users, color: 'text-blue-400' },
                  { label: 'Active Users', value: mockMetrics.activeUsers, icon: Sparkles, color: 'text-violet-400' },
                  { label: 'Premium Users', value: mockMetrics.premiumUsers, icon: CreditCard, color: 'text-amber-400' },
                  { label: 'Conversion Rate', value: `${mockMetrics.conversionRate}%`, icon: BarChart3, color: 'text-emerald-400' }
                ].map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      className="p-6 rounded-2xl bg-slate-900/50 border border-white/5"
                    >
                      <Icon className={`w-6 h-6 ${metric.color} mb-3`} />
                      <p className="text-3xl font-bold text-white">{metric.value}</p>
                      <p className="text-sm text-slate-400">{metric.label}</p>
                    </div>
                  );
                })}
              </div>

              {/* Usage stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5">
                  <h3 className="text-lg font-semibold text-white mb-4">Readings Generated</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-400">Daily Horoscopes</span>
                        <span className="text-white">{mockMetrics.dailyHoroscopes}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-400">Tarot Readings</span>
                        <span className="text-white">{mockMetrics.tarotReadings}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full w-1/2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5">
                  <h3 className="text-lg font-semibold text-white mb-4">Revenue</h3>
                  <div className="text-center py-6">
                    <p className="text-5xl font-bold text-white mb-2">
                      ${mockMetrics.revenue.toLocaleString()}
                    </p>
                    <p className="text-slate-400">Total revenue this month</p>
                  </div>
                  <div className="flex justify-center gap-4 mt-4">
                    <div className="text-center">
                      <p className="text-lg font-semibold text-emerald-400">+12%</p>
                      <p className="text-xs text-slate-500">vs last month</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-violet-400">$18.24</p>
                      <p className="text-xs text-slate-500">ARPU</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl bg-slate-900/50 border border-white/5"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Recent Users</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">User</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Tier</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Sign</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Joined</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Readings</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'Sarah M.', tier: 'premium', sign: 'Leo', joined: '2 days ago', readings: 47 },
                      { name: 'James K.', tier: 'free', sign: 'Scorpio', joined: '3 days ago', readings: 12 },
                      { name: 'Emily R.', tier: 'pro', sign: 'Pisces', joined: '5 days ago', readings: 89 },
                      { name: 'Michael T.', tier: 'free', sign: 'Taurus', joined: '1 week ago', readings: 8 },
                      { name: 'Lisa W.', tier: 'premium', sign: 'Aquarius', joined: '1 week ago', readings: 34 }
                    ].map((user, i) => (
                      <tr key={i} className="border-b border-white/5 last:border-0">
                        <td className="py-3 px-4 text-slate-300">{user.name}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs capitalize ${
                            user.tier === 'pro' 
                              ? 'bg-amber-500/20 text-amber-300'
                              : user.tier === 'premium'
                                ? 'bg-violet-500/20 text-violet-300'
                                : 'bg-slate-700 text-slate-400'
                          }`}>
                            {user.tier}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-400 capitalize">{user.sign}</td>
                        <td className="py-3 px-4 text-slate-400">{user.joined}</td>
                        <td className="py-3 px-4 text-slate-300">{user.readings}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
