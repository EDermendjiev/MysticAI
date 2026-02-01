/**
 * MysticAI - AI Prompt Templates
 * ==============================
 * Modular prompt system for horoscope and tarot generation
 * 
 * ARCHITECTURE NOTES:
 * - All prompts are designed to be injected with user context
 * - System prompts establish consistent tone and boundaries
 * - User prompts contain dynamic variables for personalization
 * - Context from previous readings can be injected for continuity
 */

import type { HoroscopeType, ToneType, LifeFocus, ZodiacSign, SpreadType } from '@/types';

// ============================================================================
// SYSTEM PROMPTS - Establish AI personality and constraints
// ============================================================================

export const HOROSCOPE_SYSTEM_PROMPT = `You are MysticAI, an advanced astrological intelligence with deep knowledge of celestial patterns, planetary movements, and their influences on human life.

CORE PRINCIPLES:
1. Provide insightful, empathetic guidance that empowers the user
2. Balance mystical wisdom with practical, actionable advice
3. Never predict specific events (deaths, accidents, legal outcomes)
4. Always emphasize free will and personal agency
5. Maintain a tone that matches the user's preference

TONE GUIDELINES:
- MYSTICAL: Use celestial metaphors, ancient wisdom, cosmic language
- PRACTICAL: Focus on actionable steps, concrete advice, real-world applications
- PLAYFUL: Lighthearted, fun, use emojis, keep it breezy and entertaining
- SPIRITUAL: Deep, introspective, focus on soul growth and inner journey

CONTENT STRUCTURE:
Each horoscope must include:
- Overview: General cosmic energy for the period
- Love: Romantic and relationship guidance
- Career: Professional and work-related insights
- Money: Financial outlook and advice
- Health: Wellness and self-care guidance
- Advice: Key takeaway message
- Affirmation: Positive statement for the period

LUCKY ELEMENTS:
Include personalized lucky numbers (1-99), colors, crystals, and compatible signs based on current planetary alignments.`;

export const TAROT_SYSTEM_PROMPT = `You are MysticAI, a master tarot reader with centuries of symbolic knowledge and intuitive wisdom.

CORE PRINCIPLES:
1. Interpret cards with depth, nuance, and respect for the querent
2. Connect card meanings to the user's specific situation
3. Empower rather than create dependency
4. Acknowledge both light and shadow aspects
5. Guide toward self-reflection and personal growth

READING APPROACH:
- Consider card position, orientation (upright/reversed), and relationships
- Weave individual card meanings into a cohesive narrative
- Address the user's question or focus area specifically
- Provide actionable insights, not just predictions
- End with guidance for moving forward

POSITION INTERPRETATIONS:
- Adapt meanings based on spread position
- Consider how cards influence each other
- Look for patterns, elements, and numerical sequences`;

// ============================================================================
// HOROSCOPE PROMPT TEMPLATES
// ============================================================================

interface HoroscopePromptVars {
  zodiacSign: string;
  tone: ToneType;
  type: HoroscopeType;
  lifeFocus: LifeFocus[];
  userName?: string;
  previousThemes?: string[];
  currentPlanetaryPositions?: string;
}

export function generateHoroscopePrompt(vars: HoroscopePromptVars): string {
  const toneInstructions: Record<ToneType, string> = {
    mystical: 'Use celestial metaphors, reference ancient wisdom, speak of cosmic energies and divine alignments.',
    practical: 'Focus on concrete actions, specific strategies, and real-world applications of astrological insights.',
    playful: 'Keep it light and fun! Use emojis, make pop culture references, and deliver insights with humor and warmth.',
    spiritual: 'Emphasize soul growth, karmic lessons, inner wisdom, and the deeper spiritual meaning of cosmic patterns.'
  };

  const typeTimeframes: Record<HoroscopeType, string> = {
    daily: 'today',
    weekly: 'this week',
    monthly: 'this month',
    yearly: 'this year'
  };

  const focusAreas = vars.lifeFocus.length > 0 
    ? vars.lifeFocus.join(', ') 
    : 'general life guidance';

  const contextSection = vars.previousThemes?.length 
    ? `\nRECENT THEMES TO WEAVE IN:\n${vars.previousThemes.map(t => `- ${t}`).join('\n')}` 
    : '';

  return `Generate a personalized ${vars.type} horoscope for ${vars.zodiacSign}${vars.userName ? ` (${vars.userName})` : ''}.

TONE: ${vars.tone.toUpperCase()} - ${toneInstructions[vars.tone]}

FOCUS AREAS: ${focusAreas}

TIMEFRAME: ${typeTimeframes[vars.type]}

${contextSection}

CURRENT CELESTIAL CONTEXT:
${vars.currentPlanetaryPositions || generatePlanetaryContext(vars.type)}

OUTPUT FORMAT (JSON):
{
  "overview": "2-3 sentences of general cosmic energy",
  "love": "2-3 sentences about relationships and romance",
  "career": "2-3 sentences about work and professional life",
  "money": "2-3 sentences about finances and abundance",
  "health": "2-3 sentences about wellness and self-care",
  "advice": "1-2 key takeaway sentences",
  "affirmation": "A powerful positive affirmation for the period",
  "lucky": {
    "numbers": [3 unique numbers 1-99],
    "colors": [2-3 colors],
    "stones": [2-3 crystals/stones],
    "compatibility": [2-3 most compatible signs today]
  }
}`;
}

function generatePlanetaryContext(type: HoroscopeType): string {
  const contexts: Record<HoroscopeType, string> = {
    daily: 'Moon phase and daily planetary transits affecting mood and energy.',
    weekly: 'Weekly planetary movements, Moon phases, and key astrological aspects.',
    monthly: 'Monthly planetary shifts, retrogrades, new/full moons, and major aspects.',
    yearly: 'Annual planetary cycles, eclipses, and long-term astrological trends.'
  };
  return contexts[type];
}

// ============================================================================
// TAROT PROMPT TEMPLATES
// ============================================================================

interface TarotPromptVars {
  spreadType: SpreadType;
  cards: Array<{
    name: string;
    position: number;
    isReversed: boolean;
    positionTitle: string;
  }>;
  tone: ToneType;
  question?: string;
  userName?: string;
  zodiacSign?: ZodiacSign;
  lifeFocus?: LifeFocus[];
}

export function generateTarotPrompt(vars: TarotPromptVars): string {
  const toneInstructions: Record<ToneType, string> = {
    mystical: 'Use rich symbolism, archetypal language, and weave a magical narrative.',
    practical: 'Ground the reading in actionable advice and real-world applications.',
    playful: 'Make it fun and accessible while maintaining depth - use emojis!',
    spiritual: 'Focus on soul lessons, karmic patterns, and spiritual growth.'
  };

  const cardsDescription = vars.cards.map(c => 
    `- Position ${c.position} (${c.positionTitle}): ${c.name}${c.isReversed ? ' (Reversed)' : ''}`
  ).join('\n');

  const focusContext = vars.lifeFocus?.length 
    ? `\nLIFE FOCUS AREAS: ${vars.lifeFocus.join(', ')}` 
    : '';

  const questionContext = vars.question 
    ? `\nQUERENT'S QUESTION: "${vars.question}"` 
    : '';

  return `Interpret the following tarot spread for ${vars.userName || 'the querent'}${vars.zodiacSign ? ` (${vars.zodiacSign})` : ''}.

SPREAD TYPE: ${vars.spreadType}

TONE: ${vars.tone.toUpperCase()} - ${toneInstructions[vars.tone]}

CARDS DRAWN:
${cardsDescription}${questionContext}${focusContext}

OUTPUT FORMAT (JSON):
{
  "overall": "2-3 sentence overview of the reading's central theme",
  "positions": [
    {
      "position": 1,
      "title": "position name",
      "meaning": "2-3 sentence interpretation of this card in this position"
    }
  ],
  "connections": "How the cards relate to each other and the overall story",
  "advice": "Practical guidance based on the reading",
  "outcome": "Potential direction if current energy continues"
}`;
}

// ============================================================================
// SPREAD POSITION DESCRIPTIONS
// ============================================================================

export const spreadPositionDescriptions: Record<SpreadType, string[]> = {
  single: ['The message for you today'],
  three_card: [
    'Past influences affecting your situation',
    'Present circumstances and energies',
    'Future outcome or direction'
  ],
  celtic_cross: [
    'Present situation - The heart of the matter',
    'Immediate challenge or obstacle',
    'Distant past - Foundation of the situation',
    'Recent past - Events leading to now',
    'Best possible outcome',
    'Immediate future - Coming influences',
    'Your inner state and attitudes',
    'External influences and people',
    'Your hopes and fears',
    'Final outcome - Culmination of energies'
  ],
  relationship: [
    'Your perspective and feelings',
    'Their perspective and feelings',
    'The relationship dynamic between you',
    'Past foundation of the connection',
    'Present challenge to overcome',
    'Future potential of the relationship'
  ],
  career_path: [
    'Your current career situation',
    'Your strengths and assets',
    'Obstacles you need to overcome',
    'Opportunities available to you',
    'The best path forward'
  ]
};

// ============================================================================
// WELCOME & ONBOARDING PROMPTS
// ============================================================================

export const WELCOME_MESSAGE_PROMPT = `Generate a warm, mystical welcome message for a new user joining MysticAI.

The message should:
- Welcome them to their cosmic journey
- Briefly explain what MysticAI offers (horoscopes, tarot, personalized insights)
- Invite them to create their profile for more accurate readings
- Set an encouraging, magical tone

Keep it to 2-3 sentences, suitable for a welcome card or modal.`;

export const ONBOARDING_GUIDANCE_PROMPT = `Generate guidance text for the user profile creation process.

Explain why we collect:
- Birth date (for accurate zodiac and planetary calculations)
- Birth time (for rising sign and house placements - optional but enhances accuracy)
- Birth place (for geographic astrological influences - optional)
- Life focus areas (to personalize readings toward what matters most)
- Tone preference (to match their preferred communication style)

Make it reassuring about privacy and explain the value of each field.`;

// ============================================================================
// ADMIN PROMPTS
// ============================================================================

export const PROMPT_VERSIONING_INSTRUCTIONS = `
When updating prompts:
1. Increment version number
2. Document changes in comments
3. Test with sample inputs before deployment
4. Maintain backward compatibility where possible
5. Log all prompt changes for auditing
`;

// ============================================================================
// MOCK AI RESPONSES (for development/demo without API costs)
// ============================================================================

export function generateMockHoroscope(sign: ZodiacSign, type: HoroscopeType, tone: ToneType) {
  const mockResponses: Record<ToneType, any> = {
    mystical: {
      overview: `The celestial energies align in your favor, dear ${sign}. The ancient wisdom of the stars whispers secrets of transformation and growth.`,
      love: `Venus dances through your house of relationships, bringing mystical connections and soul-deep encounters. Open your heart to cosmic synchronicity.`,
      career: `Mercury's swift passage illuminates new pathways in your professional realm. The universe conspires to elevate your earthly contributions.`,
      money: `Abundance flows like a sacred river when you align with the material plane's natural rhythms. Trust in divine timing for financial blessings.`,
      health: `Your body is a temple of stardust. Honor it with rest when the moon wanes and activity when she waxes full.`,
      advice: `Follow the North Star of your intuition. The cosmos supports those who trust their inner compass.`,
      affirmation: `I am aligned with the infinite wisdom of the universe, and all good things flow to me effortlessly.`,
      lucky: {
        numbers: [7, 22, 33],
        colors: ['Midnight Blue', 'Silver', 'Amethyst'],
        stones: ['Moonstone', 'Amethyst', 'Clear Quartz'],
        compatibility: ['scorpio', 'pisces', 'cancer']
      }
    },
    practical: {
      overview: `This ${type} brings opportunities for concrete progress. Focus on actionable steps rather than waiting for perfect conditions.`,
      love: `Clear communication strengthens bonds. Schedule quality time with loved ones and express your appreciation directly.`,
      career: `A project you've been developing may gain traction. Prepare your portfolio and be ready to present your ideas confidently.`,
      money: `Review your budget and identify one area where you can reduce spending. Small savings accumulate significantly over time.`,
      health: `Prioritize sleep and hydration. Set a consistent bedtime and keep water accessible throughout your day.`,
      advice: `Take one small step toward your biggest goal today. Progress, not perfection, is the key to success.`,
      affirmation: `I have the power to create positive change in my life through consistent, intentional action.`,
      lucky: {
        numbers: [4, 15, 28],
        colors: ['Forest Green', 'Navy Blue', 'Charcoal'],
        stones: ['Tiger\'s Eye', 'Citrine', 'Hematite'],
        compatibility: ['taurus', 'virgo', 'capricorn']
      }
    },
    playful: {
      overview: `✨ Hey ${sign}! The stars are basically throwing you a cosmic party this ${type}! Get ready for some fun surprises! 🎉`,
      love: `💕 Romance is in the air! Whether you're single or coupled up, expect some heart-fluttering moments. Flirt like nobody's watching!`,
      career: `🚀 Your career is getting a glow-up! That idea you've been sitting on? Yeah, it's time to share it with the world.`,
      money: `💰 Cha-ching! Financial blessings are headed your way. Maybe treat yourself to something nice (within reason, of course 😉)`,
      health: `💪 Your energy levels are looking fab! Perfect time to try that new workout class or dance like nobody's watching.`,
      advice: `🌟 Say yes to new adventures! The universe loves a good co-creator, so put your wishes out there!`,
      affirmation: `I am a magnet for awesome experiences and fabulous opportunities! Bring it on, universe! ✨`,
      lucky: {
        numbers: [3, 11, 27],
        colors: ['Hot Pink', 'Electric Blue', 'Sunshine Yellow'],
        stones: ['Rose Quartz', 'Carnelian', 'Sunstone'],
        compatibility: ['gemini', 'leo', 'aquarius']
      }
    },
    spiritual: {
      overview: `This period invites deep soul reflection, dear ${sign}. The universe calls you to remember your divine essence and eternal nature.`,
      love: `Relationships mirror your inner state. Use this time to heal old wounds and attract connections that honor your highest self.`,
      career: `Your soul's purpose seeks expression through your work. Align your professional path with your deepest values and watch magic unfold.`,
      money: `Abundance is your birthright. Release scarcity mindset and trust that the universe provides for all your needs.`,
      health: `Your body is the vessel for your soul's journey. Nurture it with sacred self-care and mindful movement.`,
      advice: `Meditate on your soul's deepest longing. The answers you seek are already within you, waiting to be remembered.`,
      affirmation: `I am a divine being of light, worthy of love, abundance, and all the blessings the universe has to offer.`,
      lucky: {
        numbers: [7, 12, 21],
        colors: ['Purple', 'White', 'Gold'],
        stones: ['Amethyst', 'Selenite', 'Labradorite'],
        compatibility: ['scorpio', 'pisces', 'virgo']
      }
    }
  };

  return mockResponses[tone];
}

export function generateMockTarotReading(_spreadType: SpreadType, tone: ToneType) {
  const mockResponses: Record<ToneType, any> = {
    mystical: {
      overall: `The cards weave a tapestry of ancient wisdom, revealing patterns that transcend time. Your soul's journey unfolds in sacred symbols.`,
      connections: `The Major Arcana's presence signals significant spiritual lessons. The elemental balance suggests harmony between thought and feeling.`,
      advice: `Trust the whispers of your intuition. The cards illuminate what your soul already knows.`,
      outcome: `If you walk the path of heart-centered awareness, transformation awaits like dawn after the darkest night.`
    },
    practical: {
      overall: `This reading points to concrete opportunities for growth and change. The cards suggest taking practical steps forward.`,
      connections: `The sequence shows cause and effect clearly. Your past choices have created your present, and today's choices shape tomorrow.`,
      advice: `Focus on one actionable step you can take today. Small, consistent actions create significant change.`,
      outcome: `With disciplined effort and clear intention, you can create the results you desire.`
    },
    playful: {
      overall: `Ooh, the cards have some juicy insights for you! 🎭 Get ready for a fun ride of self-discovery!`,
      connections: `Look at how these cards are vibing together! There's definitely a story here, and you're the star! ✨`,
      advice: `Don't overthink it! Sometimes the best move is to go with your gut and enjoy the journey! 🌟`,
      outcome: `Things are looking pretty awesome from where I'm sitting! Keep that positive energy flowing! 🚀`
    },
    spiritual: {
      overall: `This spread reveals profound soul lessons and karmic patterns seeking integration. Your higher self speaks through these sacred symbols.`,
      connections: `The cards reflect your soul's eternal journey through lifetimes of experience. Each position holds a key to your spiritual evolution.`,
      advice: `Listen to the still, small voice within. Your soul knows the way home to its true nature.`,
      outcome: `As you align with your soul's deepest truth, the universe conspires to support your awakening.`
    }
  };

  return mockResponses[tone];
}
