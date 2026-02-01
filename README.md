# MysticAI - AI-Powered Horoscope & Tarot Application

A modern, scalable web application that blends astrology, tarot, and AI personalization to deliver highly personalized cosmic guidance.

![MysticAI](https://img.shields.io/badge/MysticAI-v1.0.0-violet)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.0-cyan)

## ✨ Features

### Core Functionality
- **🔮 Personalized Horoscopes**: Daily, weekly, monthly, and yearly readings
- **🃏 AI Tarot Readings**: Multiple spread types with AI interpretations
- **👤 User Profiles**: Birth data, zodiac signs, life focus areas
- **🎨 Customizable Tones**: Mystical, practical, playful, or spiritual
- **💎 Subscription Tiers**: Free, Premium, and Pro plans

### User Experience
- **Mystical Dark Theme**: Cosmic color palette with animated backgrounds
- **Smooth Animations**: Framer Motion powered transitions
- **Mobile-First Design**: Responsive across all devices
- **Guest Mode**: Try before creating an account

### Technical Highlights
- **Type-Safe**: Full TypeScript implementation
- **State Management**: Zustand for global state
- **Component Library**: shadcn/ui + Tailwind CSS
- **AI-Ready**: Modular prompt architecture

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/mysticai.git
cd mysticai

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# OpenAI API (for AI generation)
VITE_OPENAI_API_KEY=your_openai_api_key

# Stripe (for payments)
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key

# Supabase (for database)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 📁 Project Structure

```
mysticai/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── MysticalBackground.tsx
│   │   ├── Navigation.tsx
│   │   ├── TarotCard.tsx
│   │   ├── HoroscopeCard.tsx
│   │   ├── OnboardingModal.tsx
│   │   └── SubscriptionModal.tsx
│   ├── sections/            # Page sections
│   │   ├── HomeSection.tsx
│   │   ├── HoroscopeSection.tsx
│   │   ├── TarotSection.tsx
│   │   ├── ProfileSection.tsx
│   │   └── AdminSection.tsx
│   ├── data/                # Static data
│   │   ├── tarotCards.ts    # 78-card tarot deck
│   │   ├── zodiacData.ts    # Zodiac sign information
│   │   └── prompts.ts       # AI prompt templates
│   ├── store/               # State management
│   │   └── index.ts         # Zustand stores
│   ├── types/               # TypeScript definitions
│   │   └── index.ts         # All type definitions
│   ├── App.tsx              # Main application
│   └── main.tsx             # Entry point
├── public/                  # Static assets
├── docs/                    # Documentation
└── package.json
```

## 🏗️ Architecture

### Database Schema (Conceptual)

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE,
  name VARCHAR(255),
  avatar_url TEXT,
  is_guest BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- User profiles
CREATE TABLE profiles (
  user_id UUID REFERENCES users(id),
  birth_date DATE,
  birth_time TIME,
  birth_place VARCHAR(255),
  zodiac_sign VARCHAR(20),
  life_focus TEXT[],
  tone_preference VARCHAR(20) DEFAULT 'mystical',
  notifications_enabled BOOLEAN DEFAULT false
);

-- Subscriptions
CREATE TABLE subscriptions (
  user_id UUID REFERENCES users(id),
  tier VARCHAR(20) DEFAULT 'free',
  started_at TIMESTAMP,
  expires_at TIMESTAMP,
  stripe_customer_id VARCHAR(255),
  stripe_subscription_id VARCHAR(255)
);

-- Horoscopes
CREATE TABLE horoscopes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  zodiac_sign VARCHAR(20),
  type VARCHAR(20),
  tone VARCHAR(20),
  content JSONB,
  lucky JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP,
  is_premium BOOLEAN DEFAULT false
);

-- Tarot readings
CREATE TABLE tarot_readings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  spread_type VARCHAR(30),
  cards JSONB,
  interpretation JSONB,
  question TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  is_premium BOOLEAN DEFAULT false
);
```

### AI Prompt Architecture

```typescript
// System prompts establish AI personality
const HOROSCOPE_SYSTEM_PROMPT = `You are MysticAI, an advanced astrological intelligence...`;

// User prompts are dynamically generated
interface HoroscopePromptVars {
  zodiacSign: string;
  tone: ToneType;
  type: HoroscopeType;
  lifeFocus: LifeFocus[];
  userContext?: UserContext;
}

// Modular prompt generation
function generateHoroscopePrompt(vars: HoroscopePromptVars): string {
  // Injects user data into template
  // Returns structured prompt for AI
}
```

### API Endpoints (Conceptual)

```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/guest

GET    /api/horoscope/:type          # Get horoscope
POST   /api/horoscope/generate       # Generate new horoscope

GET    /api/tarot/spreads            # List available spreads
POST   /api/tarot/draw               # Draw cards
POST   /api/tarot/interpret          # Get AI interpretation

GET    /api/user/profile
PUT    /api/user/profile

GET    /api/subscription/status
POST   /api/subscription/upgrade
POST   /api/subscription/cancel

GET    /api/admin/metrics
PUT    /api/admin/prompts
PUT    /api/admin/features
```

## 🎴 Tarot System

### Card Structure
- **Major Arcana**: 22 cards (The Fool to The World)
- **Minor Arcana**: 56 cards across 4 suits
  - Cups (Water) - emotions, relationships
  - Pentacles (Earth) - material, career
  - Swords (Air) - intellect, conflict
  - Wands (Fire) - creativity, passion

### Spread Types
| Spread | Cards | Tier | Description |
|--------|-------|------|-------------|
| Single | 1 | Free | Daily guidance card |
| Three Card | 3 | Free | Past/Present/Future |
| Celtic Cross | 10 | Premium | Comprehensive reading |
| Relationship | 6 | Premium | Partnership insights |
| Career Path | 5 | Premium | Professional guidance |

## ♈ Zodiac System

### Signs & Elements
| Element | Signs | Characteristics |
|---------|-------|-----------------|
| Fire | Aries, Leo, Sagittarius | Passion, energy, action |
| Earth | Taurus, Virgo, Capricorn | Practical, stable, material |
| Air | Gemini, Libra, Aquarius | Intellectual, social, communicative |
| Water | Cancer, Scorpio, Pisces | Emotional, intuitive, sensitive |

### Horoscope Types
- **Daily**: Moon phase and daily transits
- **Weekly**: Planetary movements overview
- **Monthly**: Major shifts and retrogrades
- **Yearly**: Annual cycles and eclipses

## 💳 Subscription Tiers

### Free
- Daily horoscope
- Weekly horoscope
- Daily tarot card
- 3-card spread

### Premium ($9.99/month)
- Everything in Free
- Monthly horoscope
- Celtic Cross spread
- Relationship spread
- Career path spread
- Personalized AI tone
- 30-day reading history

### Pro ($19.99/month)
- Everything in Premium
- Yearly horoscope
- Unlimited history
- Advanced AI interpretations
- Priority support
- Custom spread creation
- Birth chart analysis

## 🎨 Design System

### Color Palette
```css
--mystic-violet: #8b5cf6;    /* Primary actions */
--mystic-fuchsia: #d946ef;   /* Accents */
--mystic-pink: #f472b6;      /* Highlights */
--mystic-amber: #f59e0b;     /* Premium features */
--mystic-emerald: #10b981;   /* Success states */
--mystic-cyan: #06b6d4;      /* Info states */
```

### Typography
- **Headings**: Inter, font-weight 700
- **Body**: Inter, font-weight 400
- **Monospace**: JetBrains Mono (for prompts)

### Animation Principles
- **Entrance**: Fade in + slight upward motion
- **Hover**: Subtle scale (1.02) + glow
- **Loading**: Rotating sparkles
- **Transitions**: 300ms ease-in-out

## 🔐 Security Considerations

1. **No Hardcoded Secrets**: All API keys in environment variables
2. **Input Validation**: Sanitize all user inputs
3. **Rate Limiting**: Prevent API abuse
4. **HTTPS Only**: Secure all communications
5. **Data Privacy**: Minimal data collection, clear policies

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 4173
CMD ["npm", "run", "preview"]
```

## 📝 Example Outputs

### Horoscope (Mystical Tone)
```
The celestial energies align in your favor, dear Leo. 
Venus dances through your house of relationships, bringing 
mystical connections and soul-deep encounters. Open your 
heart to cosmic synchronicity.

Lucky Numbers: 7, 22, 33
Lucky Colors: Gold, Orange
Compatible Signs: Aries, Sagittarius
```

### Tarot Reading (Three Card Spread)
```
Position 1 - Past: The Tower (Reversed)
You have been resisting necessary changes, clinging to 
structures that no longer serve your growth.

Position 2 - Present: The Star
A period of hope and renewal is upon you. Trust in the 
universe's plan for your healing.

Position 3 - Future: The Sun
Joy and success await. Your authentic self will shine 
brightly, attracting abundance.

Advice: Release what no longer serves you. The universe 
conspires to elevate your path.
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- Tarot card meanings based on Rider-Waite-Smith tradition
- Zodiac data from established astrological sources
- UI components from shadcn/ui
- Icons from Lucide

---

**Disclaimer**: MysticAI is for entertainment purposes only. Astrology and tarot readings should not replace professional advice for medical, legal, or financial matters.
