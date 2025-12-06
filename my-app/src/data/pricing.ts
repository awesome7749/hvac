export interface PriceRange {
  min: number;
  max: number;
}

export interface ServicePricing {
  id: string;
  name: string;
  basePrice: PriceRange;
  perZone: PriceRange;
  perSquareFoot: PriceRange;
}

export const servicePricing: Record<string, ServicePricing> = {
  'new-ac': {
    id: 'new-ac',
    name: 'New AC Installation',
    basePrice: { min: 4000, max: 6000 },
    perZone: { min: 1500, max: 2500 },
    perSquareFoot: { min: 2, max: 4 },
  },
  'replace-ac': {
    id: 'replace-ac',
    name: 'Replace Existing AC',
    basePrice: { min: 3500, max: 5500 },
    perZone: { min: 1200, max: 2000 },
    perSquareFoot: { min: 1.5, max: 3 },
  },
  'new-heat-pump': {
    id: 'new-heat-pump',
    name: 'New Heat Pump Installation',
    basePrice: { min: 5000, max: 8000 },
    perZone: { min: 2000, max: 3500 },
    perSquareFoot: { min: 3, max: 5 },
  },
  'replace-heat-pump': {
    id: 'replace-heat-pump',
    name: 'Replace Existing Heat Pump',
    basePrice: { min: 4500, max: 7000 },
    perZone: { min: 1800, max: 3000 },
    perSquareFoot: { min: 2.5, max: 4.5 },
  },
  'oil-to-heat-pump': {
    id: 'oil-to-heat-pump',
    name: 'Convert Oil to Heat Pump',
    basePrice: { min: 8000, max: 12000 },
    perZone: { min: 2500, max: 4000 },
    perSquareFoot: { min: 4, max: 7 },
  },
  'add-zones': {
    id: 'add-zones',
    name: 'Add Zones to Existing System',
    basePrice: { min: 2000, max: 3500 },
    perZone: { min: 2000, max: 3500 },
    perSquareFoot: { min: 0, max: 0 },
  },
};

export const efficiencyMultipliers: Record<string, number> = {
  standard: 1.0,
  high: 1.15,
  ultra: 1.35,
};

export const squareFootageRanges = [
  { id: 'small', label: 'Under 1,000 sq ft', value: 800, min: 0, max: 1000 },
  { id: 'medium-small', label: '1,000 - 1,500 sq ft', value: 1250, min: 1000, max: 1500 },
  { id: 'medium', label: '1,500 - 2,000 sq ft', value: 1750, min: 1500, max: 2000 },
  { id: 'medium-large', label: '2,000 - 2,500 sq ft', value: 2250, min: 2000, max: 2500 },
  { id: 'large', label: '2,500 - 3,500 sq ft', value: 3000, min: 2500, max: 3500 },
  { id: 'xlarge', label: 'Over 3,500 sq ft', value: 4000, min: 3500, max: 10000 },
];

export interface CalculatePriceParams {
  serviceType: string;
  squareFootage: string;
  zones: number;
  brandTier: string;
  efficiencyLevel: string;
}

export const calculatePriceRange = ({
  serviceType,
  squareFootage,
  zones,
  brandTier,
  efficiencyLevel,
}: CalculatePriceParams): PriceRange => {
  const service = servicePricing[serviceType];
  if (!service) {
    return { min: 0, max: 0 };
  }

  const sqftRange = squareFootageRanges.find(r => r.id === squareFootage);
  const sqft = sqftRange?.value || 1500;

  const tierMultipliers: Record<string, number> = {
    budget: 1.0,
    'mid-range': 1.3,
    premium: 1.6,
  };

  const tierMultiplier = tierMultipliers[brandTier] || 1.0;
  const efficiencyMultiplier = efficiencyMultipliers[efficiencyLevel] || 1.0;

  const baseMin = service.basePrice.min;
  const baseMax = service.basePrice.max;

  const zoneMin = service.perZone.min * Math.max(1, zones);
  const zoneMax = service.perZone.max * Math.max(1, zones);

  const sqftMin = (service.perSquareFoot.min * sqft) / 100;
  const sqftMax = (service.perSquareFoot.max * sqft) / 100;

  const totalMin = Math.round((baseMin + zoneMin + sqftMin) * tierMultiplier * efficiencyMultiplier);
  const totalMax = Math.round((baseMax + zoneMax + sqftMax) * tierMultiplier * efficiencyMultiplier);

  return { min: totalMin, max: totalMax };
};

