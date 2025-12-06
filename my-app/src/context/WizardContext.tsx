import React, { createContext, useContext, useState, ReactNode } from 'react';

// Types
export interface HomeDetails {
  propertyType: string | null;
  squareFootage: string | null;
  floors: number | null;
  zones: number | null;
  currentFuelType: string | null;
  insulationQuality: string | null;
  homeAge: string | null;
}

export interface Equipment {
  brand: string | null;
  brandTier: string | null;
  systemType: string | null;
  efficiencyLevel: string | null;
}

export interface PriceRange {
  min: number;
  max: number;
}

export interface Rebates {
  massSave: number;
  federalTaxCredit: number;
  fuelSwitchingBonus: number;
}

export interface Pricing {
  basePrice: PriceRange;
  rebates: Rebates;
  finalPrice: PriceRange;
}

export interface TimelinePhase {
  name: string;
  duration: string;
  description: string;
}

export interface Timeline {
  totalWeeks: number;
  phases: TimelinePhase[];
}

export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  preferredContact: string;
  bestTime: string;
  agreedToContact: boolean;
}

export interface WizardData {
  serviceType: string | null;
  homeDetails: HomeDetails;
  equipment: Equipment;
  pricing: Pricing;
  timeline: Timeline;
  contactInfo: ContactInfo;
  currentStep: number;
  completedSteps: number[];
}

interface WizardContextType {
  wizardData: WizardData;
  updateServiceType: (serviceType: string) => void;
  updateHomeDetails: (homeDetails: Partial<HomeDetails>) => void;
  updateEquipment: (equipment: Partial<Equipment>) => void;
  updatePricing: (pricing: Partial<Pricing>) => void;
  updateTimeline: (timeline: Partial<Timeline>) => void;
  updateContactInfo: (contactInfo: Partial<ContactInfo>) => void;
  setCurrentStep: (step: number) => void;
  markStepCompleted: (step: number) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  resetWizard: () => void;
}

const initialState: WizardData = {
  serviceType: null,
  homeDetails: {
    propertyType: null,
    squareFootage: null,
    floors: null,
    zones: null,
    currentFuelType: null,
    insulationQuality: null,
    homeAge: null,
  },
  equipment: {
    brand: null,
    brandTier: null,
    systemType: null,
    efficiencyLevel: null,
  },
  pricing: {
    basePrice: { min: 0, max: 0 },
    rebates: {
      massSave: 0,
      federalTaxCredit: 0,
      fuelSwitchingBonus: 0,
    },
    finalPrice: { min: 0, max: 0 },
  },
  timeline: {
    totalWeeks: 0,
    phases: [],
  },
  contactInfo: {
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'MA',
    zip: '',
    preferredContact: 'email',
    bestTime: '',
    agreedToContact: false,
  },
  currentStep: 0,
  completedSteps: [],
};

const WizardContext = createContext<WizardContextType | undefined>(undefined);

interface WizardProviderProps {
  children: ReactNode;
}

export function WizardProvider({ children }: WizardProviderProps) {
  const [wizardData, setWizardData] = useState<WizardData>(initialState);

  const updateServiceType = (serviceType: string) => {
    setWizardData(prev => ({ ...prev, serviceType }));
  };

  const updateHomeDetails = (homeDetails: Partial<HomeDetails>) => {
    setWizardData(prev => ({
      ...prev,
      homeDetails: { ...prev.homeDetails, ...homeDetails }
    }));
  };

  const updateEquipment = (equipment: Partial<Equipment>) => {
    setWizardData(prev => ({
      ...prev,
      equipment: { ...prev.equipment, ...equipment }
    }));
  };

  const updatePricing = (pricing: Partial<Pricing>) => {
    setWizardData(prev => ({
      ...prev,
      pricing: { ...prev.pricing, ...pricing }
    }));
  };

  const updateTimeline = (timeline: Partial<Timeline>) => {
    setWizardData(prev => ({
      ...prev,
      timeline: { ...prev.timeline, ...timeline }
    }));
  };

  const updateContactInfo = (contactInfo: Partial<ContactInfo>) => {
    setWizardData(prev => ({
      ...prev,
      contactInfo: { ...prev.contactInfo, ...contactInfo }
    }));
  };

  const setCurrentStep = (step: number) => {
    setWizardData(prev => ({ ...prev, currentStep: step }));
  };

  const markStepCompleted = (step: number) => {
    setWizardData(prev => ({
      ...prev,
      completedSteps: prev.completedSteps.includes(step)
        ? prev.completedSteps
        : [...prev.completedSteps, step]
    }));
  };

  const goToNextStep = () => {
    setWizardData(prev => {
      const newStep = prev.currentStep + 1;
      return {
        ...prev,
        currentStep: newStep,
        completedSteps: prev.completedSteps.includes(prev.currentStep)
          ? prev.completedSteps
          : [...prev.completedSteps, prev.currentStep]
      };
    });
  };

  const goToPreviousStep = () => {
    setWizardData(prev => ({
      ...prev,
      currentStep: Math.max(0, prev.currentStep - 1)
    }));
  };

  const resetWizard = () => {
    setWizardData(initialState);
  };

  const value: WizardContextType = {
    wizardData,
    updateServiceType,
    updateHomeDetails,
    updateEquipment,
    updatePricing,
    updateTimeline,
    updateContactInfo,
    setCurrentStep,
    markStepCompleted,
    goToNextStep,
    goToPreviousStep,
    resetWizard,
  };

  return (
    <WizardContext.Provider value={value}>
      {children}
    </WizardContext.Provider>
  );
}

export function useWizard(): WizardContextType {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error('useWizard must be used within a WizardProvider');
  }
  return context;
}

export default WizardContext;

