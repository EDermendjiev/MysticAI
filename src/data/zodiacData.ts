/**
 * MysticAI - Zodiac Data
 * ======================
 * Comprehensive zodiac sign information for horoscope generation
 */

import type { ZodiacSign } from '@/types';

export interface ZodiacData {
  sign: ZodiacSign;
  name: string;
  symbol: string;
  element: 'fire' | 'earth' | 'air' | 'water';
  modality: 'cardinal' | 'fixed' | 'mutable';
  rulingPlanet: string;
  dates: string;
  traits: string[];
  strengths: string[];
  weaknesses: string[];
  compatible: ZodiacSign[];
  incompatible: ZodiacSign[];
  luckyNumbers: number[];
  luckyColors: string[];
  luckyStones: string[];
  description: string;
}

export const zodiacData: Record<ZodiacSign, ZodiacData> = {
  aries: {
    sign: 'aries',
    name: 'Aries',
    symbol: '♈',
    element: 'fire',
    modality: 'cardinal',
    rulingPlanet: 'Mars',
    dates: 'March 21 - April 19',
    traits: ['Ambitious', 'Independent', 'Impatient', 'Competitive', 'Passionate'],
    strengths: ['Courageous', 'Determined', 'Confident', 'Enthusiastic', 'Optimistic'],
    weaknesses: ['Impatient', 'Moody', 'Short-tempered', 'Impulsive', 'Aggressive'],
    compatible: ['leo', 'sagittarius', 'gemini', 'aquarius'],
    incompatible: ['cancer', 'capricorn'],
    luckyNumbers: [1, 8, 17],
    luckyColors: ['Red', 'Scarlet', 'Carmine'],
    luckyStones: ['Diamond', 'Ruby', 'Red Jasper'],
    description: 'Aries is the first sign of the zodiac, representing new beginnings and fresh starts. As a fire sign ruled by Mars, Aries individuals are natural-born leaders with boundless energy and enthusiasm.'
  },
  taurus: {
    sign: 'taurus',
    name: 'Taurus',
    symbol: '♉',
    element: 'earth',
    modality: 'fixed',
    rulingPlanet: 'Venus',
    dates: 'April 20 - May 20',
    traits: ['Reliable', 'Patient', 'Practical', 'Devoted', 'Responsible'],
    strengths: ['Reliable', 'Patient', 'Practical', 'Devoted', 'Responsible'],
    weaknesses: ['Stubborn', 'Possessive', 'Uncompromising', 'Materialistic', 'Self-indulgent'],
    compatible: ['virgo', 'capricorn', 'cancer', 'pisces'],
    incompatible: ['leo', 'aquarius'],
    luckyNumbers: [2, 6, 9, 12],
    luckyColors: ['Green', 'Pink', 'Earth tones'],
    luckyStones: ['Emerald', 'Rose Quartz', 'Jade'],
    description: 'Taurus is an earth sign represented by the bull. Like their celestial spirit animal, Taureans enjoy relaxing in serene, bucolic environments surrounded by soft sounds, soothing aromas, and succulent flavors.'
  },
  gemini: {
    sign: 'gemini',
    name: 'Gemini',
    symbol: '♊',
    element: 'air',
    modality: 'mutable',
    rulingPlanet: 'Mercury',
    dates: 'May 21 - June 20',
    traits: ['Gentle', 'Affectionate', 'Curious', 'Adaptable', 'Quick-witted'],
    strengths: ['Gentle', 'Affectionate', 'Curious', 'Adaptable', 'Quick-witted'],
    weaknesses: ['Nervous', 'Inconsistent', 'Indecisive', 'Restless', 'Anxious'],
    compatible: ['libra', 'aquarius', 'aries', 'leo'],
    incompatible: ['virgo', 'pisces'],
    luckyNumbers: [5, 7, 14, 23],
    luckyColors: ['Light Green', 'Yellow', 'Sky Blue'],
    luckyStones: ['Agate', 'Tiger\'s Eye', 'Citrine'],
    description: 'Gemini is an air sign represented by the celestial twins. Because of Geminis\' intrinsic duality, they\'re often falsely misrepresented as two-faced. In reality, Gemini rarely has a hidden agenda.'
  },
  cancer: {
    sign: 'cancer',
    name: 'Cancer',
    symbol: '♋',
    element: 'water',
    modality: 'cardinal',
    rulingPlanet: 'Moon',
    dates: 'June 21 - July 22',
    traits: ['Tenacious', 'Highly Imaginative', 'Loyal', 'Emotional', 'Sympathetic'],
    strengths: ['Tenacious', 'Highly Imaginative', 'Loyal', 'Emotional', 'Sympathetic'],
    weaknesses: ['Moody', 'Pessimistic', 'Suspicious', 'Manipulative', 'Insecure'],
    compatible: ['scorpio', 'pisces', 'taurus', 'virgo'],
    incompatible: ['aries', 'libra'],
    luckyNumbers: [2, 7, 11, 16, 20],
    luckyColors: ['White', 'Silver', 'Pale Blue'],
    luckyStones: ['Moonstone', 'Pearl', 'Ruby'],
    description: 'Cancer is a water sign represented by the crab. This crustacean seamlessly weaves between the sea and shore representing Cancer\'s ability to exist in both emotional and material realms.'
  },
  leo: {
    sign: 'leo',
    name: 'Leo',
    symbol: '♌',
    element: 'fire',
    modality: 'fixed',
    rulingPlanet: 'Sun',
    dates: 'July 23 - August 22',
    traits: ['Creative', 'Passionate', 'Generous', 'Warm-hearted', 'Cheerful'],
    strengths: ['Creative', 'Passionate', 'Generous', 'Warm-hearted', 'Cheerful'],
    weaknesses: ['Arrogant', 'Stubborn', 'Self-centered', 'Lazy', 'Inflexible'],
    compatible: ['aries', 'sagittarius', 'gemini', 'libra'],
    incompatible: ['taurus', 'scorpio'],
    luckyNumbers: [1, 3, 10, 19],
    luckyColors: ['Gold', 'Orange', 'Yellow', 'Red'],
    luckyStones: ['Peridot', 'Ruby', 'Carnelian'],
    description: 'Leo is a fire sign represented by the lion. These spirited fire signs are the kings and queens of the celestial jungle. They\'re delighted to embrace their royal status.'
  },
  virgo: {
    sign: 'virgo',
    name: 'Virgo',
    symbol: '♍',
    element: 'earth',
    modality: 'mutable',
    rulingPlanet: 'Mercury',
    dates: 'August 23 - September 22',
    traits: ['Loyal', 'Analytical', 'Kind', 'Hardworking', 'Practical'],
    strengths: ['Loyal', 'Analytical', 'Kind', 'Hardworking', 'Practical'],
    weaknesses: ['Shyness', 'Worry', 'Overly critical', 'All work and no play', 'Perfectionist'],
    compatible: ['taurus', 'capricorn', 'cancer', 'scorpio'],
    incompatible: ['gemini', 'sagittarius'],
    luckyNumbers: [5, 14, 15, 23, 32],
    luckyColors: ['Beige', 'Sage Green', 'Navy Blue'],
    luckyStones: ['Sapphire', 'Carnelian', 'Amazonite'],
    description: 'Virgo is an earth sign historically represented by the goddess of wheat and agriculture. Virgos are logical, practical, and systematic in their approach to life.'
  },
  libra: {
    sign: 'libra',
    name: 'Libra',
    symbol: '♎',
    element: 'air',
    modality: 'cardinal',
    rulingPlanet: 'Venus',
    dates: 'September 23 - October 22',
    traits: ['Cooperative', 'Diplomatic', 'Gracious', 'Fair-minded', 'Social'],
    strengths: ['Cooperative', 'Diplomatic', 'Gracious', 'Fair-minded', 'Social'],
    weaknesses: ['Indecisive', 'Avoids confrontations', 'Self-pity', 'Superficial', 'Vain'],
    compatible: ['gemini', 'aquarius', 'leo', 'sagittarius'],
    incompatible: ['cancer', 'capricorn'],
    luckyNumbers: [4, 6, 13, 15, 24],
    luckyColors: ['Pink', 'Light Blue', 'Lavender'],
    luckyStones: ['Opal', 'Rose Quartz', 'Lapis Lazuli'],
    description: 'Libra is an air sign represented by the scales. Interestingly, Libra is the only inanimate object of the zodiac. The scales reflect Libra\'s fixation on balance and harmony.'
  },
  scorpio: {
    sign: 'scorpio',
    name: 'Scorpio',
    symbol: '♏',
    element: 'water',
    modality: 'fixed',
    rulingPlanet: 'Pluto',
    dates: 'October 23 - November 21',
    traits: ['Resourceful', 'Brave', 'Passionate', 'Stubborn', 'A true friend'],
    strengths: ['Resourceful', 'Brave', 'Passionate', 'Stubborn', 'A true friend'],
    weaknesses: ['Distrusting', 'Jealous', 'Secretive', 'Violent', 'Resentful'],
    compatible: ['cancer', 'pisces', 'virgo', 'capricorn'],
    incompatible: ['leo', 'aquarius'],
    luckyNumbers: [8, 11, 18, 22],
    luckyColors: ['Crimson', 'Burgundy', 'Black', 'Deep Red'],
    luckyStones: ['Topaz', 'Garnet', 'Obsidian'],
    description: 'Scorpio is a water sign that uses emotional energy as fuel, cultivating powerful wisdom through both the physical and unseen realms. Scorpio is one of the most complex signs.'
  },
  sagittarius: {
    sign: 'sagittarius',
    name: 'Sagittarius',
    symbol: '♐',
    element: 'fire',
    modality: 'mutable',
    rulingPlanet: 'Jupiter',
    dates: 'November 22 - December 21',
    traits: ['Generous', 'Idealistic', 'Great sense of humor', 'Enthusiastic', 'Adventurous'],
    strengths: ['Generous', 'Idealistic', 'Great sense of humor', 'Enthusiastic', 'Adventurous'],
    weaknesses: ['Promises more than can deliver', 'Very impatient', 'Will say anything', 'Restless', 'Overconfident'],
    compatible: ['aries', 'leo', 'libra', 'aquarius'],
    incompatible: ['virgo', 'pisces'],
    luckyNumbers: [3, 12, 21, 30],
    luckyColors: ['Purple', 'Blue', 'Plum'],
    luckyStones: ['Turquoise', 'Topaz', 'Amethyst'],
    description: 'Sagittarius is a fire sign represented by the archer. Sagittarians are always on a quest for knowledge. The last fire sign of the zodiac, Sagittarius launches its many pursuits like blazing arrows.'
  },
  capricorn: {
    sign: 'capricorn',
    name: 'Capricorn',
    symbol: '♑',
    element: 'earth',
    modality: 'cardinal',
    rulingPlanet: 'Saturn',
    dates: 'December 22 - January 19',
    traits: ['Responsible', 'Disciplined', 'Self-control', 'Good managers', 'Practical'],
    strengths: ['Responsible', 'Disciplined', 'Self-control', 'Good managers', 'Practical'],
    weaknesses: ['Know-it-all', 'Unforgiving', 'Condescending', 'Pessimistic', 'Cold'],
    compatible: ['taurus', 'virgo', 'scorpio', 'pisces'],
    incompatible: ['aries', 'libra'],
    luckyNumbers: [4, 8, 13, 22, 31],
    luckyColors: ['Brown', 'Black', 'Dark Gray', 'Forest Green'],
    luckyStones: ['Garnet', 'Onyx', 'Jet'],
    description: 'Capricorn is an earth sign represented by the sea-goat, a mythological creature with the body of a goat and tail of a fish. Accordingly, Capricorns are skilled at navigating both the material and emotional realms.'
  },
  aquarius: {
    sign: 'aquarius',
    name: 'Aquarius',
    symbol: '♒',
    element: 'air',
    modality: 'fixed',
    rulingPlanet: 'Uranus',
    dates: 'January 20 - February 18',
    traits: ['Progressive', 'Original', 'Independent', 'Humanitarian', 'Intellectual'],
    strengths: ['Progressive', 'Original', 'Independent', 'Humanitarian', 'Intellectual'],
    weaknesses: ['Runs from emotional expression', 'Temperamental', 'Uncompromising', 'Aloof', 'Detached'],
    compatible: ['gemini', 'libra', 'aries', 'sagittarius'],
    incompatible: ['taurus', 'scorpio'],
    luckyNumbers: [4, 7, 11, 22, 29],
    luckyColors: ['Light Blue', 'Silver', 'Electric Blue'],
    luckyStones: ['Amethyst', 'Aquamarine', 'Labradorite'],
    description: 'Aquarius is the last air sign of the zodiac. Despite the "aqua" in its name, Aquarius is actually the last air sign of the zodiac. Aquarius is represented by the water bearer, the mystical healer who bestows water, or life, upon the land.'
  },
  pisces: {
    sign: 'pisces',
    name: 'Pisces',
    symbol: '♓',
    element: 'water',
    modality: 'mutable',
    rulingPlanet: 'Neptune',
    dates: 'February 19 - March 20',
    traits: ['Compassionate', 'Artistic', 'Intuitive', 'Gentle', 'Wise'],
    strengths: ['Compassionate', 'Artistic', 'Intuitive', 'Gentle', 'Wise'],
    weaknesses: ['Fearful', 'Overly trusting', 'Sad', 'Desire to escape reality', 'Can be a victim'],
    compatible: ['cancer', 'scorpio', 'taurus', 'capricorn'],
    incompatible: ['gemini', 'sagittarius'],
    luckyNumbers: [3, 9, 12, 15, 18, 24],
    luckyColors: ['Sea Green', 'Lavender', 'Purple', 'Mauve'],
    luckyStones: ['Aquamarine', 'Amethyst', 'Bloodstone'],
    description: 'Pisces is a water sign represented by two fish swimming in opposite directions. This represents Pisces\' constant division of attention between fantasy and reality.'
  }
};

// Helper functions
export function getZodiacByDate(month: number, day: number): ZodiacSign {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'aquarius';
  return 'pisces';
}

export function getZodiacData(sign: ZodiacSign): ZodiacData {
  return zodiacData[sign];
}

export function getAllZodiacSigns(): ZodiacSign[] {
  return Object.keys(zodiacData) as ZodiacSign[];
}

export function getCompatibleSigns(sign: ZodiacSign): ZodiacSign[] {
  return zodiacData[sign].compatible;
}

export function getElementalSigns(element: ZodiacData['element']): ZodiacSign[] {
  return (Object.keys(zodiacData) as ZodiacSign[]).filter(
    s => zodiacData[s].element === element
  );
}
