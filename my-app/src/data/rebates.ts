export interface MassSaveRebate {
  efficiencyLevel: string;
  heatPumpRebate: number;
  acRebate: number;
}

export const massSaveRebates: MassSaveRebate[] = [
  {
    efficiencyLevel: 'standard',
    heatPumpRebate: 1250,
    acRebate: 500,
  },
  {
    efficiencyLevel: 'high',
    heatPumpRebate: 2500,
    acRebate: 1000,
  },
  {
    efficiencyLevel: 'ultra',
    heatPumpRebate: 4000,
    acRebate: 1500,
  },
];

export const fuelSwitchingBonus: Record<string, number> = {
  oil: 2000,
  propane: 1500,
  gas: 1000,
  electric: 0,
};

export const federalTaxCredit = {
  percentage: 0.30,
  maxAmount: 2000,
  eligibleServices: ['new-heat-pump', 'replace-heat-pump', 'oil-to-heat-pump'],
};

export interface CalculateRebatesParams {
  serviceType: string;
  efficiencyLevel: string;
  currentFuelType: string;
  basePrice: { min: number; max: number };
}

export interface RebateBreakdown {
  massSave: number;
  fuelSwitchingBonus: number;
  federalTaxCredit: number;
  totalRebates: number;
}

export const calculateRebates = ({
  serviceType,
  efficiencyLevel,
  currentFuelType,
  basePrice,
}: CalculateRebatesParams): RebateBreakdown => {
  const isHeatPump = serviceType.includes('heat-pump');
  const rebateData = massSaveRebates.find(r => r.efficiencyLevel === efficiencyLevel);
  
  // Mass Save rebate
  const massSave = rebateData 
    ? (isHeatPump ? rebateData.heatPumpRebate : rebateData.acRebate)
    : 0;

  // Fuel switching bonus (only for conversions)
  const fuelBonus = serviceType === 'oil-to-heat-pump' 
    ? (fuelSwitchingBonus[currentFuelType] || 0)
    : 0;

  // Federal tax credit (only for heat pumps)
  let taxCredit = 0;
  if (federalTaxCredit.eligibleServices.includes(serviceType)) {
    const avgPrice = (basePrice.min + basePrice.max) / 2;
    taxCredit = Math.min(avgPrice * federalTaxCredit.percentage, federalTaxCredit.maxAmount);
  }

  return {
    massSave,
    fuelSwitchingBonus: fuelBonus,
    federalTaxCredit: Math.round(taxCredit),
    totalRebates: massSave + fuelBonus + Math.round(taxCredit),
  };
};

export const massSaveInfo = {
  programName: 'Mass Save',
  description: 'Mass Save is a collaborative of Massachusetts electric and gas utilities and energy efficiency service providers working to reduce energy costs and greenhouse gas emissions.',
  website: 'https://www.masssave.com',
  eligibility: [
    'Must be a customer of a participating utility',
    'Property must be located in Massachusetts',
    'Equipment must meet minimum efficiency requirements',
    'Installation must be performed by a qualified contractor',
  ],
  incomeQualified: {
    description: 'Income-eligible customers may qualify for enhanced rebates up to 100% of project costs.',
    maxIncome: {
      household1: 39440,
      household2: 51640,
      household3: 63840,
      household4: 76040,
    },
  },
  heatLoan: {
    name: 'Mass Save HEAT Loan',
    description: '0% interest loans up to $50,000 for energy efficiency improvements.',
    term: 'Up to 7 years',
    rate: '0% APR',
  },
};

