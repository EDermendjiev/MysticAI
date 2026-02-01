/**
 * MysticAI - Tarot Card Database
 * ==============================
 * Complete 78-card tarot deck with meanings, associations, and metadata
 */

import type { TarotCard, ZodiacSign } from '@/types';

// Major Arcana (22 cards)
export const majorArcana: TarotCard[] = [
  {
    id: 'ma-00',
    name: 'The Fool',
    arcana: 'major',
    number: 0,
    image: '/tarot/major/fool.jpg',
    uprightMeaning: 'New beginnings, innocence, spontaneity, free spirit, infinite potential',
    reversedMeaning: 'Recklessness, risk-taking, naivety, poor judgment, holding back',
    keywords: ['beginnings', 'innocence', 'spontaneity', 'potential', 'freedom'],
    element: 'Air',
    planet: 'Uranus',
    zodiac: ['aquarius']
  },
  {
    id: 'ma-01',
    name: 'The Magician',
    arcana: 'major',
    number: 1,
    image: '/tarot/major/magician.jpg',
    uprightMeaning: 'Manifestation, resourcefulness, power, inspired action, creation',
    reversedMeaning: 'Manipulation, poor planning, untapped talents, deception',
    keywords: ['manifestation', 'power', 'action', 'creation', 'skill'],
    element: 'Air',
    planet: 'Mercury',
    zodiac: ['gemini', 'virgo']
  },
  {
    id: 'ma-02',
    name: 'The High Priestess',
    arcana: 'major',
    number: 2,
    image: '/tarot/major/high-priestess.jpg',
    uprightMeaning: 'Intuition, sacred knowledge, divine feminine, subconscious mind, mystery',
    reversedMeaning: 'Secrets, disconnected from intuition, withdrawal, silence',
    keywords: ['intuition', 'mystery', 'wisdom', 'secrets', 'subconscious'],
    element: 'Water',
    planet: 'Moon',
    zodiac: ['cancer']
  },
  {
    id: 'ma-03',
    name: 'The Empress',
    arcana: 'major',
    number: 3,
    image: '/tarot/major/empress.jpg',
    uprightMeaning: 'Femininity, beauty, nature, nurturing, abundance, creativity',
    reversedMeaning: 'Creative block, dependence on others, emptiness, smothering',
    keywords: ['abundance', 'fertility', 'nurturing', 'creativity', 'nature'],
    element: 'Earth',
    planet: 'Venus',
    zodiac: ['taurus', 'libra']
  },
  {
    id: 'ma-04',
    name: 'The Emperor',
    arcana: 'major',
    number: 4,
    image: '/tarot/major/emperor.jpg',
    uprightMeaning: 'Authority, structure, father figure, stability, discipline, control',
    reversedMeaning: 'Tyranny, rigidity, coldness, lack of discipline, chaos',
    keywords: ['authority', 'structure', 'control', 'stability', 'discipline'],
    element: 'Fire',
    planet: 'Mars',
    zodiac: ['aries']
  },
  {
    id: 'ma-05',
    name: 'The Hierophant',
    arcana: 'major',
    number: 5,
    image: '/tarot/major/hierophant.jpg',
    uprightMeaning: 'Spiritual wisdom, religious beliefs, conformity, tradition, institutions',
    reversedMeaning: 'Personal beliefs, freedom, challenging the status quo, rebellion',
    keywords: ['tradition', 'spirituality', 'belief', 'conformity', 'education'],
    element: 'Earth',
    planet: 'Jupiter',
    zodiac: ['sagittarius']
  },
  {
    id: 'ma-06',
    name: 'The Lovers',
    arcana: 'major',
    number: 6,
    image: '/tarot/major/lovers.jpg',
    uprightMeaning: 'Love, harmony, relationships, values alignment, choices, union',
    reversedMeaning: 'Self-love, disharmony, imbalance, misalignment of values',
    keywords: ['love', 'union', 'choice', 'harmony', 'relationship'],
    element: 'Air',
    planet: 'Mercury',
    zodiac: ['gemini']
  },
  {
    id: 'ma-07',
    name: 'The Chariot',
    arcana: 'major',
    number: 7,
    image: '/tarot/major/chariot.jpg',
    uprightMeaning: 'Control, willpower, success, action, determination, victory',
    reversedMeaning: 'Self-discipline, opposition, lack of direction, aggression',
    keywords: ['victory', 'control', 'willpower', 'determination', 'success'],
    element: 'Water',
    planet: 'Moon',
    zodiac: ['cancer']
  },
  {
    id: 'ma-08',
    name: 'Strength',
    arcana: 'major',
    number: 8,
    image: '/tarot/major/strength.jpg',
    uprightMeaning: 'Strength, courage, persuasion, influence, compassion, patience',
    reversedMeaning: 'Inner strength, self-doubt, low energy, raw emotion, anger',
    keywords: ['strength', 'courage', 'patience', 'compassion', 'control'],
    element: 'Fire',
    planet: 'Sun',
    zodiac: ['leo']
  },
  {
    id: 'ma-09',
    name: 'The Hermit',
    arcana: 'major',
    number: 9,
    image: '/tarot/major/hermit.jpg',
    uprightMeaning: 'Soul-searching, introspection, being alone, inner guidance, wisdom',
    reversedMeaning: 'Isolation, loneliness, withdrawal, rejection, lost your way',
    keywords: ['introspection', 'solitude', 'wisdom', 'guidance', 'reflection'],
    element: 'Earth',
    planet: 'Mercury',
    zodiac: ['virgo']
  },
  {
    id: 'ma-10',
    name: 'Wheel of Fortune',
    arcana: 'major',
    number: 10,
    image: '/tarot/major/wheel-of-fortune.jpg',
    uprightMeaning: 'Good luck, karma, life cycles, destiny, turning point, change',
    reversedMeaning: 'Bad luck, resistance to change, breaking cycles, unwelcome change',
    keywords: ['change', 'cycles', 'fate', 'luck', 'turning point'],
    element: 'Fire',
    planet: 'Jupiter',
    zodiac: ['sagittarius']
  },
  {
    id: 'ma-11',
    name: 'Justice',
    arcana: 'major',
    number: 11,
    image: '/tarot/major/justice.jpg',
    uprightMeaning: 'Justice, fairness, truth, cause and effect, law, clarity',
    reversedMeaning: 'Unfairness, lack of accountability, dishonesty, corruption',
    keywords: ['justice', 'fairness', 'truth', 'balance', 'law'],
    element: 'Air',
    planet: 'Venus',
    zodiac: ['libra']
  },
  {
    id: 'ma-12',
    name: 'The Hanged Man',
    arcana: 'major',
    number: 12,
    image: '/tarot/major/hanged-man.jpg',
    uprightMeaning: 'Pause, surrender, letting go, new perspectives, sacrifice',
    reversedMeaning: 'Delays, resistance, stalling, indecision, needless sacrifice',
    keywords: ['surrender', 'sacrifice', 'perspective', 'pause', 'letting go'],
    element: 'Water',
    planet: 'Neptune',
    zodiac: ['pisces']
  },
  {
    id: 'ma-13',
    name: 'Death',
    arcana: 'major',
    number: 13,
    image: '/tarot/major/death.jpg',
    uprightMeaning: 'Endings, change, transformation, transition, letting go, release',
    reversedMeaning: 'Resistance to change, inability to move on, stagnation, decay',
    keywords: ['transformation', 'ending', 'change', 'transition', 'release'],
    element: 'Water',
    planet: 'Pluto',
    zodiac: ['scorpio']
  },
  {
    id: 'ma-14',
    name: 'Temperance',
    arcana: 'major',
    number: 14,
    image: '/tarot/major/temperance.jpg',
    uprightMeaning: 'Balance, moderation, patience, purpose, meaning, blending',
    reversedMeaning: 'Imbalance, excess, self-healing, re-alignment, discord',
    keywords: ['balance', 'moderation', 'patience', 'harmony', 'blending'],
    element: 'Fire',
    planet: 'Jupiter',
    zodiac: ['sagittarius']
  },
  {
    id: 'ma-15',
    name: 'The Devil',
    arcana: 'major',
    number: 15,
    image: '/tarot/major/devil.jpg',
    uprightMeaning: 'Shadow self, attachment, addiction, restriction, sexuality, materialism',
    reversedMeaning: 'Releasing limiting beliefs, exploring dark thoughts, detachment',
    keywords: ['bondage', 'materialism', 'temptation', 'addiction', 'shadow'],
    element: 'Earth',
    planet: 'Saturn',
    zodiac: ['capricorn']
  },
  {
    id: 'ma-16',
    name: 'The Tower',
    arcana: 'major',
    number: 16,
    image: '/tarot/major/tower.jpg',
    uprightMeaning: 'Sudden change, upheaval, chaos, revelation, awakening, destruction',
    reversedMeaning: 'Personal transformation, fear of change, averting disaster',
    keywords: ['upheaval', 'chaos', 'revelation', 'awakening', 'destruction'],
    element: 'Fire',
    planet: 'Mars',
    zodiac: ['scorpio']
  },
  {
    id: 'ma-17',
    name: 'The Star',
    arcana: 'major',
    number: 17,
    image: '/tarot/major/star.jpg',
    uprightMeaning: 'Hope, faith, purpose, renewal, spirituality, inspiration, serenity',
    reversedMeaning: 'Lack of faith, despair, self-trust issues, discouragement',
    keywords: ['hope', 'inspiration', 'serenity', 'renewal', 'spirituality'],
    element: 'Air',
    planet: 'Uranus',
    zodiac: ['aquarius']
  },
  {
    id: 'ma-18',
    name: 'The Moon',
    arcana: 'major',
    number: 18,
    image: '/tarot/major/moon.jpg',
    uprightMeaning: 'Illusion, fear, anxiety, subconscious, intuition, dreams, uncertainty',
    reversedMeaning: 'Release of fear, repressed emotion, inner confusion, clarity',
    keywords: ['illusion', 'fear', 'anxiety', 'subconscious', 'intuition'],
    element: 'Water',
    planet: 'Moon',
    zodiac: ['pisces']
  },
  {
    id: 'ma-19',
    name: 'The Sun',
    arcana: 'major',
    number: 19,
    image: '/tarot/major/sun.jpg',
    uprightMeaning: 'Positivity, fun, warmth, success, vitality, joy, confidence',
    reversedMeaning: 'Inner child, feeling down, overly optimistic, temporary depression',
    keywords: ['joy', 'success', 'celebration', 'vitality', 'positivity'],
    element: 'Fire',
    planet: 'Sun',
    zodiac: ['leo']
  },
  {
    id: 'ma-20',
    name: 'Judgement',
    arcana: 'major',
    number: 20,
    image: '/tarot/major/judgement.jpg',
    uprightMeaning: 'Judgement, rebirth, inner calling, absolution, awakening, redemption',
    reversedMeaning: 'Self-doubt, refusal of self-examination, unfair blame, karma',
    keywords: ['judgement', 'rebirth', 'awakening', 'redemption', 'calling'],
    element: 'Fire',
    planet: 'Pluto',
    zodiac: ['scorpio']
  },
  {
    id: 'ma-21',
    name: 'The World',
    arcana: 'major',
    number: 21,
    image: '/tarot/major/world.jpg',
    uprightMeaning: 'Completion, integration, accomplishment, travel, fulfillment, unity',
    reversedMeaning: 'Seeking personal closure, short-cuts, delays, lack of completion',
    keywords: ['completion', 'fulfillment', 'integration', 'accomplishment', 'travel'],
    element: 'Earth',
    planet: 'Saturn',
    zodiac: ['capricorn']
  }
];

// Minor Arcana - Cups (14 cards)
export const cupsCards: TarotCard[] = [
  { id: 'cu-01', name: 'Ace of Cups', arcana: 'minor', suit: 'cups', number: 1, image: '/tarot/cups/ace.jpg', uprightMeaning: 'New feelings, spiritual awakening, intuition, creativity, love', reversedMeaning: 'Emotional loss, blocked creativity, emptiness, unexpressed feelings', keywords: ['love', 'emotions', 'creativity', 'intuition', 'new feelings'], element: 'Water', planet: 'Moon', zodiac: ['cancer', 'scorpio', 'pisces'] },
  { id: 'cu-02', name: 'Two of Cups', arcana: 'minor', suit: 'cups', number: 2, image: '/tarot/cups/two.jpg', uprightMeaning: 'Unity, partnership, mutual attraction, harmony, love', reversedMeaning: 'Broken relationships, disharmony, distrust, imbalance', keywords: ['partnership', 'union', 'harmony', 'love', 'attraction'], element: 'Water', planet: 'Venus', zodiac: ['cancer'] },
  { id: 'cu-03', name: 'Three of Cups', arcana: 'minor', suit: 'cups', number: 3, image: '/tarot/cups/three.jpg', uprightMeaning: 'Celebration, friendship, creativity, community, joy', reversedMeaning: 'Overindulgence, gossip, isolation, partying, drama', keywords: ['celebration', 'friendship', 'joy', 'community', 'creativity'], element: 'Water', planet: 'Mercury', zodiac: ['cancer'] },
  { id: 'cu-04', name: 'Four of Cups', arcana: 'minor', suit: 'cups', number: 4, image: '/tarot/cups/four.jpg', uprightMeaning: 'Apathy, contemplation, disconnectedness, meditation, re-evaluation', reversedMeaning: 'Awareness, wake-up call, clarity, choosing happiness', keywords: ['contemplation', 'apathy', 'meditation', 'disconnection', 'reevaluation'], element: 'Water', planet: 'Moon', zodiac: ['cancer'] },
  { id: 'cu-05', name: 'Five of Cups', arcana: 'minor', suit: 'cups', number: 5, image: '/tarot/cups/five.jpg', uprightMeaning: 'Regret, failure, disappointment, pessimism, loss', reversedMeaning: 'Acceptance, moving on, finding peace, contentment', keywords: ['loss', 'regret', 'disappointment', 'grief', 'sorrow'], element: 'Water', planet: 'Mars', zodiac: ['scorpio'] },
  { id: 'cu-06', name: 'Six of Cups', arcana: 'minor', suit: 'cups', number: 6, image: '/tarot/cups/six.jpg', uprightMeaning: 'Nostalgia, childhood memories, innocence, joy, past influences', reversedMeaning: 'Living in the past, forgiveness, lacking playfulness', keywords: ['nostalgia', 'memories', 'innocence', 'joy', 'past'], element: 'Water', planet: 'Sun', zodiac: ['scorpio'] },
  { id: 'cu-07', name: 'Seven of Cups', arcana: 'minor', suit: 'cups', number: 7, image: '/tarot/cups/seven.jpg', uprightMeaning: 'Choices, fantasies, wishful thinking, illusion, imagination', reversedMeaning: 'Clarity, making choices, reality check, determination', keywords: ['choices', 'fantasies', 'dreams', 'illusions', 'imagination'], element: 'Water', planet: 'Venus', zodiac: ['scorpio'] },
  { id: 'cu-08', name: 'Eight of Cups', arcana: 'minor', suit: 'cups', number: 8, image: '/tarot/cups/eight.jpg', uprightMeaning: 'Disappointment, abandonment, withdrawal, seeking deeper meaning', reversedMeaning: 'Avoidance, fear of change, settling, lack of depth', keywords: ['abandonment', 'withdrawal', 'journey', 'seeking', 'disappointment'], element: 'Water', planet: 'Saturn', zodiac: ['pisces'] },
  { id: 'cu-09', name: 'Nine of Cups', arcana: 'minor', suit: 'cups', number: 9, image: '/tarot/cups/nine.jpg', uprightMeaning: 'Contentment, satisfaction, gratitude, wish come true, pleasure', reversedMeaning: 'Inner happiness, materialism, dissatisfaction, indulgence', keywords: ['wishes', 'satisfaction', 'contentment', 'happiness', 'gratitude'], element: 'Water', planet: 'Jupiter', zodiac: ['pisces'] },
  { id: 'cu-10', name: 'Ten of Cups', arcana: 'minor', suit: 'cups', number: 10, image: '/tarot/cups/ten.jpg', uprightMeaning: 'Divine love, blissful relationships, harmony, alignment, family', reversedMeaning: 'Broken home, domestic violence, values misalignment', keywords: ['happiness', 'family', 'harmony', 'fulfillment', 'love'], element: 'Water', planet: 'Mars', zodiac: ['pisces'] },
  { id: 'cu-pa', name: 'Page of Cups', arcana: 'minor', suit: 'cups', number: 11, image: '/tarot/cups/page.jpg', uprightMeaning: 'Creative opportunities, intuitive messages, curiosity, possibility', reversedMeaning: 'New ideas, emotional immaturity, creative block, bad news', keywords: ['creativity', 'intuition', 'messages', 'curiosity', 'possibility'], element: 'Water', planet: 'Moon', zodiac: ['cancer', 'scorpio', 'pisces'] },
  { id: 'cu-kn', name: 'Knight of Cups', arcana: 'minor', suit: 'cups', number: 12, image: '/tarot/cups/knight.jpg', uprightMeaning: 'Romance, charm, idealism, imagination, following your heart', reversedMeaning: 'Unrealistic, jealousy, moodiness, disappointment', keywords: ['romance', 'charm', 'idealism', 'imagination', 'emotion'], element: 'Water', planet: 'Moon', zodiac: ['cancer', 'scorpio', 'pisces'] },
  { id: 'cu-qu', name: 'Queen of Cups', arcana: 'minor', suit: 'cups', number: 13, image: '/tarot/cups/queen.jpg', uprightMeaning: 'Compassionate, caring, emotionally stable, intuitive, empathetic', reversedMeaning: 'Insecurity, co-dependency, manipulation, moodiness', keywords: ['compassion', 'intuition', 'empathy', 'nurturing', 'emotion'], element: 'Water', planet: 'Moon', zodiac: ['cancer', 'scorpio', 'pisces'] },
  { id: 'cu-ki', name: 'King of Cups', arcana: 'minor', suit: 'cups', number: 14, image: '/tarot/cups/king.jpg', uprightMeaning: 'Emotionally balanced, compassionate, diplomatic, wise, calm', reversedMeaning: 'Moody, emotionally manipulative, selfish, insecure', keywords: ['emotional balance', 'wisdom', 'diplomacy', 'compassion', 'calm'], element: 'Water', planet: 'Moon', zodiac: ['cancer', 'scorpio', 'pisces'] }
];

// Minor Arcana - Pentacles (14 cards)
export const pentaclesCards: TarotCard[] = [
  { id: 'pe-01', name: 'Ace of Pentacles', arcana: 'minor', suit: 'pentacles', number: 1, image: '/tarot/pentacles/ace.jpg', uprightMeaning: 'New financial opportunity, prosperity, security, abundance, manifestation', reversedMeaning: 'Lost opportunity, lack of planning, scarcity, missed chance', keywords: ['prosperity', 'abundance', 'manifestation', 'opportunity', 'security'], element: 'Earth', planet: 'Mercury', zodiac: ['taurus', 'virgo', 'capricorn'] },
  { id: 'pe-02', name: 'Two of Pentacles', arcana: 'minor', suit: 'pentacles', number: 2, image: '/tarot/pentacles/two.jpg', uprightMeaning: 'Balance, adaptability, time management, prioritization, flexibility', reversedMeaning: 'Overwhelm, disorganization, reprioritization, chaos', keywords: ['balance', 'adaptability', 'juggling', 'flexibility', 'time management'], element: 'Earth', planet: 'Jupiter', zodiac: ['capricorn'] },
  { id: 'pe-03', name: 'Three of Pentacles', arcana: 'minor', suit: 'pentacles', number: 3, image: '/tarot/pentacles/three.jpg', uprightMeaning: 'Teamwork, collaboration, learning, implementation, growth', reversedMeaning: 'Lack of teamwork, disregard for skills, poor quality, conflict', keywords: ['teamwork', 'collaboration', 'skill', 'craftsmanship', 'learning'], element: 'Earth', planet: 'Mars', zodiac: ['capricorn'] },
  { id: 'pe-04', name: 'Four of Pentacles', arcana: 'minor', suit: 'pentacles', number: 4, image: '/tarot/pentacles/four.jpg', uprightMeaning: 'Security, conservation, frugality, control, possessiveness', reversedMeaning: 'Greed, materialism, self-protection, releasing control', keywords: ['security', 'conservation', 'control', 'possessiveness', 'frugality'], element: 'Earth', planet: 'Sun', zodiac: ['capricorn'] },
  { id: 'pe-05', name: 'Five of Pentacles', arcana: 'minor', suit: 'pentacles', number: 5, image: '/tarot/pentacles/five.jpg', uprightMeaning: 'Financial loss, poverty, lack mindset, isolation, worry', reversedMeaning: 'Recovery from loss, spiritual poverty, finding help', keywords: ['hardship', 'poverty', 'isolation', 'worry', 'loss'], element: 'Earth', planet: 'Mercury', zodiac: ['taurus'] },
  { id: 'pe-06', name: 'Six of Pentacles', arcana: 'minor', suit: 'pentacles', number: 6, image: '/tarot/pentacles/six.jpg', uprightMeaning: 'Generosity, charity, giving, prosperity, sharing wealth', reversedMeaning: 'Debt, selfishness, one-sided charity, strings attached', keywords: ['generosity', 'charity', 'giving', 'sharing', 'prosperity'], element: 'Earth', planet: 'Moon', zodiac: ['taurus'] },
  { id: 'pe-07', name: 'Seven of Pentacles', arcana: 'minor', suit: 'pentacles', number: 7, image: '/tarot/pentacles/seven.jpg', uprightMeaning: 'Long-term view, sustainable results, perseverance, investment', reversedMeaning: 'Lack of long-term vision, limited success, impatience', keywords: ['patience', 'investment', 'growth', 'assessment', 'planning'], element: 'Earth', planet: 'Saturn', zodiac: ['taurus'] },
  { id: 'pe-08', name: 'Eight of Pentacles', arcana: 'minor', suit: 'pentacles', number: 8, image: '/tarot/pentacles/eight.jpg', uprightMeaning: 'Apprenticeship, repetitive tasks, mastery, skill development', reversedMeaning: 'Self-development, perfectionism, misdirected activity', keywords: ['skill', 'mastery', 'diligence', 'craftsmanship', 'apprenticeship'], element: 'Earth', planet: 'Sun', zodiac: ['virgo'] },
  { id: 'pe-09', name: 'Nine of Pentacles', arcana: 'minor', suit: 'pentacles', number: 9, image: '/tarot/pentacles/nine.jpg', uprightMeaning: 'Abundance, luxury, self-sufficiency, financial independence', reversedMeaning: 'Self-worth issues, superficiality, living beyond means', keywords: ['abundance', 'luxury', 'independence', 'self-sufficiency', 'comfort'], element: 'Earth', planet: 'Venus', zodiac: ['virgo'] },
  { id: 'pe-10', name: 'Ten of Pentacles', arcana: 'minor', suit: 'pentacles', number: 10, image: '/tarot/pentacles/ten.jpg', uprightMeaning: 'Wealth, financial security, family, long-term success, inheritance', reversedMeaning: 'Financial failure, loneliness, loss, family issues', keywords: ['wealth', 'legacy', 'family', 'security', 'inheritance'], element: 'Earth', planet: 'Mercury', zodiac: ['virgo'] },
  { id: 'pe-pa', name: 'Page of Pentacles', arcana: 'minor', suit: 'pentacles', number: 11, image: '/tarot/pentacles/page.jpg', uprightMeaning: 'Manifestation, financial opportunity, skill development, ambition', reversedMeaning: 'Lack of progress, procrastination, learn from failure', keywords: ['ambition', 'opportunity', 'study', 'manifestation', 'diligence'], element: 'Earth', planet: 'Mercury', zodiac: ['taurus', 'virgo', 'capricorn'] },
  { id: 'pe-kn', name: 'Knight of Pentacles', arcana: 'minor', suit: 'pentacles', number: 12, image: '/tarot/pentacles/knight.jpg', uprightMeaning: 'Hard work, productivity, routine, conservatism, persistence', reversedMeaning: 'Self-discipline, boredom, feeling stuck, perfectionism', keywords: ['diligence', 'responsibility', 'persistence', 'routine', 'work'], element: 'Earth', planet: 'Mercury', zodiac: ['taurus', 'virgo', 'capricorn'] },
  { id: 'pe-qu', name: 'Queen of Pentacles', arcana: 'minor', suit: 'pentacles', number: 13, image: '/tarot/pentacles/queen.jpg', uprightMeaning: 'Nurturing, practical, providing financially, working parent', reversedMeaning: 'Financial independence, self-care, work-home conflict', keywords: ['nurturing', 'practical', 'abundance', 'security', 'comfort'], element: 'Earth', planet: 'Mercury', zodiac: ['taurus', 'virgo', 'capricorn'] },
  { id: 'pe-ki', name: 'King of Pentacles', arcana: 'minor', suit: 'pentacles', number: 14, image: '/tarot/pentacles/king.jpg', uprightMeaning: 'Wealth, business, leadership, security, discipline, abundance', reversedMeaning: 'Financially inept, obsessed with wealth, stubborn', keywords: ['abundance', 'prosperity', 'security', 'discipline', 'leadership'], element: 'Earth', planet: 'Mercury', zodiac: ['taurus', 'virgo', 'capricorn'] }
];

// Minor Arcana - Swords (14 cards)
export const swordsCards: TarotCard[] = [
  { id: 'sw-01', name: 'Ace of Swords', arcana: 'minor', suit: 'swords', number: 1, image: '/tarot/swords/ace.jpg', uprightMeaning: 'Breakthrough, clarity, sharp mind, new ideas, communication', reversedMeaning: 'Confusion, chaos, lack of clarity, miscommunication', keywords: ['clarity', 'breakthrough', 'truth', 'new ideas', 'communication'], element: 'Air', planet: 'Mercury', zodiac: ['gemini', 'libra', 'aquarius'] },
  { id: 'sw-02', name: 'Two of Swords', arcana: 'minor', suit: 'swords', number: 2, image: '/tarot/swords/two.jpg', uprightMeaning: 'Difficult choices, indecision, stalemate, blocked emotions', reversedMeaning: 'Information overload, indecision, confusion, stalemate', keywords: ['indecision', 'stalemate', 'blocked emotions', 'avoidance', 'choice'], element: 'Air', planet: 'Moon', zodiac: ['libra'] },
  { id: 'sw-03', name: 'Three of Swords', arcana: 'minor', suit: 'swords', number: 3, image: '/tarot/swords/three.jpg', uprightMeaning: 'Heartbreak, grief, sorrow, emotional pain, rejection', reversedMeaning: 'Recovery, forgiveness, moving on, releasing pain', keywords: ['heartbreak', 'grief', 'sorrow', 'pain', 'rejection'], element: 'Air', planet: 'Saturn', zodiac: ['libra'] },
  { id: 'sw-04', name: 'Four of Swords', arcana: 'minor', suit: 'swords', number: 4, image: '/tarot/swords/four.jpg', uprightMeaning: 'Rest, restoration, contemplation, recuperation, meditation', reversedMeaning: 'Restlessness, burnout, lack of progress, stagnation', keywords: ['rest', 'restoration', 'contemplation', 'recuperation', 'meditation'], element: 'Air', planet: 'Jupiter', zodiac: ['libra'] },
  { id: 'sw-05', name: 'Five of Swords', arcana: 'minor', suit: 'swords', number: 5, image: '/tarot/swords/five.jpg', uprightMeaning: 'Conflict, defeat, winning at all costs, betrayal, loss', reversedMeaning: 'Reconciliation, making amends, past resentment', keywords: ['conflict', 'defeat', 'betrayal', 'loss', 'winning'], element: 'Air', planet: 'Venus', zodiac: ['aquarius'] },
  { id: 'sw-06', name: 'Six of Swords', arcana: 'minor', suit: 'swords', number: 6, image: '/tarot/swords/six.jpg', uprightMeaning: 'Transition, change, moving on, leaving behind, travel', reversedMeaning: 'Resistance to change, unfinished business, baggage', keywords: ['transition', 'change', 'moving on', 'travel', 'journey'], element: 'Air', planet: 'Mercury', zodiac: ['aquarius'] },
  { id: 'sw-07', name: 'Seven of Swords', arcana: 'minor', suit: 'swords', number: 7, image: '/tarot/swords/seven.jpg', uprightMeaning: 'Deception, strategy, sneakiness, getting away with something', reversedMeaning: 'Coming clean, rethinking approach, conscience', keywords: ['deception', 'strategy', 'stealth', 'cunning', 'tactics'], element: 'Air', planet: 'Moon', zodiac: ['aquarius'] },
  { id: 'sw-08', name: 'Eight of Swords', arcana: 'minor', suit: 'swords', number: 8, image: '/tarot/swords/eight.jpg', uprightMeaning: 'Restriction, imprisonment, self-victimization, negative thoughts', reversedMeaning: 'Freedom, release, taking control, new perspective', keywords: ['restriction', 'imprisonment', 'victimhood', 'negative thoughts', 'bondage'], element: 'Air', planet: 'Jupiter', zodiac: ['gemini'] },
  { id: 'sw-09', name: 'Nine of Swords', arcana: 'minor', suit: 'swords', number: 9, image: '/tarot/swords/nine.jpg', uprightMeaning: 'Anxiety, worry, fear, nightmares, negative thinking', reversedMeaning: 'Hope, reaching out, despair, inner turmoil', keywords: ['anxiety', 'worry', 'fear', 'nightmares', 'obsession'], element: 'Air', planet: 'Mars', zodiac: ['gemini'] },
  { id: 'sw-10', name: 'Ten of Swords', arcana: 'minor', suit: 'swords', number: 10, image: '/tarot/swords/ten.jpg', uprightMeaning: 'Painful endings, deep wounds, betrayal, loss, crisis', reversedMeaning: 'Recovery, regeneration, resisting an inevitable end', keywords: ['ending', 'betrayal', 'loss', 'crisis', 'pain'], element: 'Air', planet: 'Sun', zodiac: ['gemini'] },
  { id: 'sw-pa', name: 'Page of Swords', arcana: 'minor', suit: 'swords', number: 11, image: '/tarot/swords/page.jpg', uprightMeaning: 'Curiosity, new ideas, thirst for knowledge, communication', reversedMeaning: 'Deception, manipulation, all talk and no action', keywords: ['curiosity', 'ideas', 'communication', 'vigilance', 'truth'], element: 'Air', planet: 'Mercury', zodiac: ['gemini', 'libra', 'aquarius'] },
  { id: 'sw-kn', name: 'Knight of Swords', arcana: 'minor', suit: 'swords', number: 12, image: '/tarot/swords/knight.jpg', uprightMeaning: 'Action, impulsiveness, defending beliefs, haste, ambition', reversedMeaning: 'No direction, disregard for consequences, unprepared', keywords: ['action', 'speed', 'ambition', 'aggression', 'haste'], element: 'Air', planet: 'Mercury', zodiac: ['gemini', 'libra', 'aquarius'] },
  { id: 'sw-qu', name: 'Queen of Swords', arcana: 'minor', suit: 'swords', number: 13, image: '/tarot/swords/queen.jpg', uprightMeaning: 'Independent, unbiased judgment, clear boundaries, direct', reversedMeaning: 'Cold-hearted, cruel, bitterness, overly emotional', keywords: ['independence', 'clarity', 'truth', 'perception', 'intelligence'], element: 'Air', planet: 'Mercury', zodiac: ['gemini', 'libra', 'aquarius'] },
  { id: 'sw-ki', name: 'King of Swords', arcana: 'minor', suit: 'swords', number: 14, image: '/tarot/swords/king.jpg', uprightMeaning: 'Mental clarity, intellectual power, authority, truth', reversedMeaning: 'Quiet power, inner truth, misuse of power, manipulation', keywords: ['authority', 'intellect', 'truth', 'clarity', 'logic'], element: 'Air', planet: 'Mercury', zodiac: ['gemini', 'libra', 'aquarius'] }
];

// Minor Arcana - Wands (14 cards)
export const wandsCards: TarotCard[] = [
  { id: 'wa-01', name: 'Ace of Wands', arcana: 'minor', suit: 'wands', number: 1, image: '/tarot/wands/ace.jpg', uprightMeaning: 'Inspiration, new opportunities, growth, potential, creativity', reversedMeaning: 'Lack of motivation, delays, missed opportunities', keywords: ['inspiration', 'creativity', 'potential', 'new beginnings', 'energy'], element: 'Fire', planet: 'Mars', zodiac: ['aries', 'leo', 'sagittarius'] },
  { id: 'wa-02', name: 'Two of Wands', arcana: 'minor', suit: 'wands', number: 2, image: '/tarot/wands/two.jpg', uprightMeaning: 'Future planning, progress, decisions, discovery, choices', reversedMeaning: 'Fear of unknown, lack of planning, disorganization', keywords: ['planning', 'decisions', 'discovery', 'choices', 'future'], element: 'Fire', planet: 'Mars', zodiac: ['aries'] },
  { id: 'wa-03', name: 'Three of Wands', arcana: 'minor', suit: 'wands', number: 3, image: '/tarot/wands/three.jpg', uprightMeaning: 'Progress, expansion, foresight, overseas opportunities, growth', reversedMeaning: 'Obstacles, delays, frustration,限制 growth', keywords: ['expansion', 'foresight', 'progress', 'leadership', 'growth'], element: 'Fire', planet: 'Sun', zodiac: ['aries'] },
  { id: 'wa-04', name: 'Four of Wands', arcana: 'minor', suit: 'wands', number: 4, image: '/tarot/wands/four.jpg', uprightMeaning: 'Celebration, joy, harmony, relaxation, homecoming, community', reversedMeaning: 'Lack of support, instability, home conflicts, transition', keywords: ['celebration', 'joy', 'harmony', 'community', 'home'], element: 'Fire', planet: 'Venus', zodiac: ['aries'] },
  { id: 'wa-05', name: 'Five of Wands', arcana: 'minor', suit: 'wands', number: 5, image: '/tarot/wands/five.jpg', uprightMeaning: 'Conflict, competition, tension, diversity, disagreement', reversedMeaning: 'Avoiding conflict, respecting differences, resolution', keywords: ['conflict', 'competition', 'tension', 'diversity', 'struggle'], element: 'Fire', planet: 'Saturn', zodiac: ['leo'] },
  { id: 'wa-06', name: 'Six of Wands', arcana: 'minor', suit: 'wands', number: 6, image: '/tarot/wands/six.jpg', uprightMeaning: 'Success, public recognition, progress, self-confidence, victory', reversedMeaning: 'Private achievement, fall from grace, egotism, fear of success', keywords: ['victory', 'success', 'recognition', 'confidence', 'triumph'], element: 'Fire', planet: 'Jupiter', zodiac: ['leo'] },
  { id: 'wa-07', name: 'Seven of Wands', arcana: 'minor', suit: 'wands', number: 7, image: '/tarot/wands/seven.jpg', uprightMeaning: 'Challenge, competition, protection, perseverance, defense', reversedMeaning: 'Exhaustion, giving up, overwhelmed, inadequate', keywords: ['defense', 'perseverance', 'protection', 'challenge', 'standing ground'], element: 'Fire', planet: 'Mars', zodiac: ['leo'] },
  { id: 'wa-08', name: 'Eight of Wands', arcana: 'minor', suit: 'wands', number: 8, image: '/tarot/wands/eight.jpg', uprightMeaning: 'Speed, action, air travel, movement, swift change, progress', reversedMeaning: 'Delays, frustration, resisting change, slowing down', keywords: ['speed', 'action', 'movement', 'progress', 'swiftness'], element: 'Fire', planet: 'Mercury', zodiac: ['sagittarius'] },
  { id: 'wa-09', name: 'Nine of Wands', arcana: 'minor', suit: 'wands', number: 9, image: '/tarot/wands/nine.jpg', uprightMeaning: 'Resilience, grit, last stand, perseverance, courage, persistence', reversedMeaning: 'Exhaustion, fatigue, questioning motivations, giving up', keywords: ['resilience', 'persistence', 'courage', 'perseverance', 'stamina'], element: 'Fire', planet: 'Moon', zodiac: ['sagittarius'] },
  { id: 'wa-10', name: 'Ten of Wands', arcana: 'minor', suit: 'wands', number: 10, image: '/tarot/wands/ten.jpg', uprightMeaning: 'Burden, responsibility, hard work, stress, achievement', reversedMeaning: 'Inability to delegate, overstressed, burnt out', keywords: ['burden', 'responsibility', 'hard work', 'stress', 'achievement'], element: 'Fire', planet: 'Saturn', zodiac: ['sagittarius'] },
  { id: 'wa-pa', name: 'Page of Wands', arcana: 'minor', suit: 'wands', number: 11, image: '/tarot/wands/page.jpg', uprightMeaning: 'Inspiration, ideas, discovery, limitless potential, free spirit', reversedMeaning: 'Lack of direction, procrastination, create your own opportunities', keywords: ['inspiration', 'discovery', 'enthusiasm', 'exploration', 'freedom'], element: 'Fire', planet: 'Mars', zodiac: ['aries', 'leo', 'sagittarius'] },
  { id: 'wa-kn', name: 'Knight of Wands', arcana: 'minor', suit: 'wands', number: 12, image: '/tarot/wands/knight.jpg', uprightMeaning: 'Energy, passion, lust, action, adventure, impulsiveness', reversedMeaning: 'Anger, impulsiveness, recklessness, delay, frustration', keywords: ['energy', 'passion', 'action', 'adventure', 'impulsiveness'], element: 'Fire', planet: 'Mars', zodiac: ['aries', 'leo', 'sagittarius'] },
  { id: 'wa-qu', name: 'Queen of Wands', arcana: 'minor', suit: 'wands', number: 13, image: '/tarot/wands/queen.jpg', uprightMeaning: 'Courage, confidence, independence, social butterfly, determination', reversedMeaning: 'Self-respect, self-confidence, introversion, re-establish sense of Self', keywords: ['confidence', 'courage', 'determination', 'joy', 'vibrancy'], element: 'Fire', planet: 'Mars', zodiac: ['aries', 'leo', 'sagittarius'] },
  { id: 'wa-ki', name: 'King of Wands', arcana: 'minor', suit: 'wands', number: 14, image: '/tarot/wands/king.jpg', uprightMeaning: 'Leadership, vision, entrepreneur, honor, charisma, boldness', reversedMeaning: 'Impulsiveness, haste, ruthless, high expectations', keywords: ['leadership', 'vision', 'entrepreneur', 'charisma', 'boldness'], element: 'Fire', planet: 'Mars', zodiac: ['aries', 'leo', 'sagittarius'] }
];

// Complete deck
export const fullTarotDeck: TarotCard[] = [
  ...majorArcana,
  ...cupsCards,
  ...pentaclesCards,
  ...swordsCards,
  ...wandsCards
];

// Helper functions
export function getCardById(id: string): TarotCard | undefined {
  return fullTarotDeck.find(card => card.id === id);
}

export function getCardsBySuit(suit: TarotCard['suit']): TarotCard[] {
  return fullTarotDeck.filter(card => card.suit === suit);
}

export function getMajorArcana(): TarotCard[] {
  return majorArcana;
}

export function getRandomCard(): TarotCard {
  return fullTarotDeck[Math.floor(Math.random() * fullTarotDeck.length)];
}

export function drawCards(count: number): TarotCard[] {
  const shuffled = [...fullTarotDeck].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getCardByZodiac(sign: ZodiacSign): TarotCard[] {
  return fullTarotDeck.filter(card => card.zodiac?.includes(sign));
}

// Spread position meanings
export const spreadPositionDescriptions: Record<string, string[]> = {
  single: ['The message for you today'],
  three_card: ['Past influences', 'Present situation', 'Future outcome'],
  celtic_cross: [
    'Present situation',
    'Immediate challenge',
    'Distant past foundation',
    'Recent past',
    'Best outcome',
    'Immediate future',
    'Your inner state',
    'External influences',
    'Hopes and fears',
    'Final outcome'
  ],
  relationship: [
    'Your perspective',
    'Their perspective',
    'The relationship dynamic',
    'Past foundation',
    'Present challenge',
    'Future potential'
  ],
  career_path: [
    'Current career state',
    'Your strengths',
    'Obstacles to overcome',
    'Opportunities ahead',
    'Best path forward'
  ]
};
