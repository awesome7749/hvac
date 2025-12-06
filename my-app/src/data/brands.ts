export interface Brand {
  id: string;
  name: string;
  tier: 'budget' | 'mid-range' | 'premium';
  description: string;
  warranty: string;
  highlights: string[];
  logo?: string;
}

export const brands: Brand[] = [
  {
    id: 'tcl',
    name: 'TCL',
    tier: 'budget',
    description: 'Affordable and reliable mini-split systems with solid performance.',
    warranty: '5-year parts, 7-year compressor',
    highlights: [
      'Best value for budget-conscious buyers',
      'Wi-Fi enabled models available',
      'Quiet operation',
    ],
  },
  {
    id: 'gree',
    name: 'Gree',
    tier: 'budget',
    description: 'World\'s largest AC manufacturer offering great value.',
    warranty: '5-year parts, 7-year compressor',
    highlights: [
      'Excellent price-to-performance ratio',
      'Wide range of capacities',
      'Energy-efficient models',
    ],
  },
  {
    id: 'goodman',
    name: 'Goodman',
    tier: 'mid-range',
    description: 'American-made quality with strong dealer support.',
    warranty: '10-year parts, 10-year compressor',
    highlights: [
      'Made in the USA',
      'Excellent parts availability',
      'Strong contractor network',
    ],
  },
  {
    id: 'bosch',
    name: 'Bosch',
    tier: 'mid-range',
    description: 'German engineering with exceptional efficiency ratings.',
    warranty: '10-year parts, 10-year compressor',
    highlights: [
      'Ultra-quiet operation',
      'High SEER ratings',
      'Inverter technology standard',
    ],
  },
  {
    id: 'daikin',
    name: 'Daikin',
    tier: 'premium',
    description: 'Industry leader in innovation and reliability.',
    warranty: '12-year parts, 12-year compressor',
    highlights: [
      'Best-in-class efficiency',
      'Advanced inverter technology',
      'Exceptional cold-climate performance',
      'Industry-leading warranty',
    ],
  },
];

export const brandTiers = {
  budget: {
    name: 'Budget-Friendly',
    description: 'Quality systems at affordable prices',
    priceMultiplier: 1.0,
  },
  'mid-range': {
    name: 'Mid-Range',
    description: 'Balance of performance and value',
    priceMultiplier: 1.3,
  },
  premium: {
    name: 'Premium',
    description: 'Top-tier performance and longevity',
    priceMultiplier: 1.6,
  },
};

export const getBrandsByTier = (tier: Brand['tier']): Brand[] => {
  return brands.filter(brand => brand.tier === tier);
};

export const getBrandById = (id: string): Brand | undefined => {
  return brands.find(brand => brand.id === id);
};

