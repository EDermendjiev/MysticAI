# MysticAI - Technical Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │   React UI  │  │  Zustand    │  │    Framer Motion        │  │
│  │  Components │  │    Store    │  │     Animations          │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API LAYER (Next.js)                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │  Horoscope  │  │    Tarot    │  │      Subscription       │  │
│  │    API      │  │    API      │  │         API             │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SERVICE LAYER                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │   OpenAI    │  │    Stripe   │  │    Authentication       │  │
│  │   Service   │  │   Service   │  │       Service           │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │  PostgreSQL │  │    Redis    │  │    File Storage         │  │
│  │  (Supabase) │  │   (Cache)   │  │    (Images)             │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

### State Management Flow

```
User Action
    │
    ▼
┌─────────────────┐
│  UI Component   │
│  (React + FM)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Zustand Store  │
│  (Global State) │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌───────┐  ┌────────┐
│ Local │  │ Server │
│Storage│  │  API   │
└───────┘  └────────┘
```

### Store Structure

```typescript
// User Store - Authentication & Profile
interface UserState {
  user: User | null;
  profile: UserProfile | null;
  isAuthenticated: boolean;
  isGuest: boolean;
}

// Subscription Store - Payments & Access
interface SubscriptionState {
  subscription: SubscriptionStatus;
  checkFeatureAccess: (tier: SubscriptionTier) => boolean;
}

// Readings Store - Horoscope & Tarot History
interface ReadingsState {
  horoscopes: Horoscope[];
  tarotReadings: TarotReading[];
  readingHistory: string[];
}

// UI Store - Interface State
interface UIState {
  isDarkMode: boolean;
  currentSection: string;
  modals: ModalState;
}

// Admin Store - Feature Management
interface AdminState {
  featureFlags: Record<string, boolean>;
  promptVersions: Record<string, number>;
}
```

## AI Integration Architecture

### Prompt System

```
┌─────────────────────────────────────────────────────────┐
│                    PROMPT PIPELINE                       │
│                                                          │
│  1. USER CONTEXT                                         │
│     ├── Zodiac Sign                                      │
│     ├── Life Focus Areas                                 │
│     ├── Tone Preference                                  │
│     └── Recent Reading History                           │
│                                                          │
│  2. TEMPLATE SELECTION                                   │
│     ├── Horoscope Template                               │
│     ├── Tarot Template                                   │
│     └── Custom Template                                  │
│                                                          │
│  3. VARIABLE INJECTION                                   │
│     ├── Replace {{variables}}                            │
│     ├── Add context from history                         │
│     └── Apply tone modifiers                             │
│                                                          │
│  4. AI GENERATION                                        │
│     ├── Send to OpenAI API                               │
│     ├── Parse JSON response                              │
│     └── Validate structure                               │
│                                                          │
│  5. POST-PROCESSING                                      │
│     ├── Add lucky elements                               │
│     ├── Format for display                               │
│     └── Cache result                                     │
└─────────────────────────────────────────────────────────┘
```

### Prompt Templates

```typescript
// Horoscope Generation
interface HoroscopePrompt {
  system: string;      // AI personality & constraints
  user: string;        // Dynamic content with variables
  variables: {
    zodiacSign: string;
    tone: ToneType;
    type: HoroscopeType;
    focus: LifeFocus[];
    history: string[];
  };
}

// Tarot Interpretation
interface TarotPrompt {
  system: string;
  user: string;
  variables: {
    spreadType: SpreadType;
    cards: DrawnCard[];
    question?: string;
    tone: ToneType;
  };
}
```

## Data Models

### Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    users    │───────│  profiles   │       │subscriptions│
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │       │ user_id(FK) │       │ user_id(FK) │
│ email       │       │ birth_date  │       │ tier        │
│ name        │       │ zodiac_sign │       │ expires_at  │
│ is_guest    │       │ life_focus  │       │ stripe_id   │
│ created_at  │       │ tone_pref   │       └─────────────┘
└─────────────┘       └─────────────┘
        │
        │             ┌─────────────┐       ┌─────────────┐
        └─────────────│  horoscopes │       │tarot_reading│
                      ├─────────────┤       ├─────────────┤
                      │ id (PK)     │       │ id (PK)     │
                      │ user_id(FK) │       │ user_id(FK) │
                      │ zodiac_sign │       │ spread_type │
                      │ type        │       │ cards[]     │
                      │ content     │       │ interpret   │
                      │ lucky       │       │ created_at  │
                      │ created_at  │       └─────────────┘
                      └─────────────┘
```

## Security Architecture

### Authentication Flow

```
┌─────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────┐
│  User   │────▶│   Login     │────▶│   OAuth     │────▶│  JWT    │
│         │     │   Form      │     │  Provider   │     │ Token   │
└─────────┘     └─────────────┘     └─────────────┘     └────┬────┘
                                                              │
                         ┌────────────────────────────────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │   Client Storage    │
              │  (httpOnly cookie)  │
              └─────────────────────┘
```

### API Security

```typescript
// Middleware stack
const middleware = [
  cors(),                    // CORS headers
  helmet(),                  // Security headers
  rateLimit({               // Rate limiting
    windowMs: 15 * 60 * 1000,
    max: 100
  }),
  authMiddleware,            // JWT verification
  validationMiddleware       // Input validation
];
```

## Performance Optimizations

### Caching Strategy

```
┌─────────────────────────────────────────────────────────┐
│                    CACHE LAYERS                          │
│                                                          │
│  L1: React Query Cache                                   │
│  ├── Horoscope data (24h TTL)                            │
│  ├── User profile (session)                              │
│  └── Tarot meanings (infinite)                           │
│                                                          │
│  L2: Redis Cache                                         │
│  ├── AI-generated content (1h TTL)                       │
│  ├── User sessions (24h TTL)                             │
│  └── Rate limit counters (15min TTL)                     │
│                                                          │
│  L3: CDN Cache                                           │
│  ├── Static assets (infinite)                            │
│  ├── Tarot card images (1week)                           │
│  └── Zodiac data (infinite)                              │
└─────────────────────────────────────────────────────────┘
```

### Code Splitting

```typescript
// Lazy load sections
const HoroscopeSection = lazy(() => import('./sections/HoroscopeSection'));
const TarotSection = lazy(() => import('./sections/TarotSection'));
const ProfileSection = lazy(() => import('./sections/ProfileSection'));

// Preload on hover
const preloadSection = (section: string) => {
  const preloads: Record<string, () => Promise<any>> = {
    horoscope: () => import('./sections/HoroscopeSection'),
    tarot: () => import('./sections/TarotSection'),
    profile: () => import('./sections/ProfileSection')
  };
  preloads[section]?.();
};
```

## Scalability Considerations

### Horizontal Scaling

```
                    ┌─────────────┐
                    │  Load Balancer
                    │   (Nginx/ALB)
                    └──────┬──────┘
                           │
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
    ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
    │  App Server │ │  App Server │ │  App Server │
    │     #1      │ │     #2      │ │     #3      │
    └──────┬──────┘ └──────┬──────┘ └──────┬──────┘
           │               │               │
           └───────────────┼───────────────┘
                           ▼
                    ┌─────────────┐
                    │    Redis    │
                    │   Cluster   │
                    └──────┬──────┘
                           │
                    ┌──────┴──────┐
                    │  PostgreSQL │
                    │   Primary   │
                    └─────────────┘
```

### Database Optimization

```sql
-- Indexes for common queries
CREATE INDEX idx_horoscopes_user_date ON horoscopes(user_id, created_at);
CREATE INDEX idx_tarot_user_date ON tarot_readings(user_id, created_at);
CREATE INDEX idx_users_email ON users(email);

-- Partitioning for large tables
CREATE TABLE horoscopes_2024 PARTITION OF horoscopes
  FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');

-- Materialized view for analytics
CREATE MATERIALIZED VIEW daily_metrics AS
SELECT 
  DATE(created_at) as date,
  COUNT(*) as horoscope_count,
  COUNT(DISTINCT user_id) as unique_users
FROM horoscopes
GROUP BY DATE(created_at);
```

## Error Handling

### Error Boundary Structure

```
App (Error Boundary)
    │
    ├── Navigation
    │
    ├── Main Content (Error Boundary)
    │   │
    │   ├── HoroscopeSection (Error Boundary)
    │   │   └── HoroscopeCard
    │   │
    │   ├── TarotSection (Error Boundary)
    │   │   └── TarotCard
    │   │
    │   └── ProfileSection (Error Boundary)
    │
    └── Modals (Error Boundary)
```

### Error Types

```typescript
enum ErrorType {
  NETWORK = 'network',           // API connection issues
  AUTH = 'auth',                 // Authentication errors
  VALIDATION = 'validation',     // Input validation
  AI_GENERATION = 'ai_generation', // AI service errors
  NOT_FOUND = 'not_found',       // Resource not found
  UNKNOWN = 'unknown'            // Unhandled errors
}

interface AppError {
  type: ErrorType;
  message: string;
  code: string;
  recoverable: boolean;
  retry?: () => void;
}
```

## Testing Strategy

### Test Pyramid

```
                    ┌─────────┐
                    │   E2E   │  ← Cypress/Playwright
                    │  (10%)  │     User journeys
                    └────┬────┘
                   ┌─────┴─────┐
                   │ Integration│  ← React Testing Library
                   │   (20%)   │     Component + API
                   └─────┬─────┘
              ┌──────────┴──────────┐
              │        Unit          │  ← Jest/Vitest
              │       (70%)          │     Functions, hooks
              └──────────────────────┘
```

### Critical Test Paths

1. **User Onboarding**
   - Profile creation
   - Zodiac detection
   - Preference selection

2. **Horoscope Generation**
   - Type selection
   - AI generation
   - Display formatting

3. **Tarot Reading**
   - Card drawing
   - Spread layouts
   - Interpretation display

4. **Subscription Flow**
   - Upgrade process
   - Feature gating
   - Payment handling

## Deployment Pipeline

```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│  Push   │───▶│   CI    │───▶│  Build  │───▶│  Test   │───▶│ Deploy  │
│  Code   │    │  Check  │    │  Assets │    │  Suite  │    │  Prod   │
└─────────┘    └─────────┘    └─────────┘    └─────────┘    └─────────┘
                    │                              │
                    ▼                              ▼
              ┌─────────┐                    ┌─────────┐
              │  Lint   │                    │  E2E    │
              │  Test   │                    │  Tests  │
              └─────────┘                    └─────────┘
```

## Monitoring & Analytics

### Key Metrics

| Metric | Target | Alert Threshold |
|--------|--------|-----------------|
| Page Load | < 2s | > 3s |
| API Response | < 500ms | > 1s |
| Error Rate | < 1% | > 5% |
| AI Generation | < 5s | > 10s |
| Conversion | > 10% | < 5% |

### Logging Levels

```typescript
enum LogLevel {
  DEBUG = 'debug',   // Development only
  INFO = 'info',     // General events
  WARN = 'warn',     // Recoverable issues
  ERROR = 'error',   // Critical failures
  FATAL = 'fatal'    // App crashes
}
```

---

This architecture is designed for:
- **Scalability**: Horizontal scaling ready
- **Maintainability**: Clear separation of concerns
- **Performance**: Multiple caching layers
- **Security**: Defense in depth approach
- **Developer Experience**: Type-safe, well-documented
