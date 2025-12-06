import React from 'react';
import { useWizard } from '../context/WizardContext';
import SelectionCard from '../components/SelectionCard';
import NavigationButtons from '../components/NavigationButtons';
import { brands, brandTiers, getBrandsByTier } from '../data/brands';
import './WizardStep.css';

const systemTypes = [
  {
    id: 'mini-split',
    title: 'Ductless Mini-Split',
    description: 'Individual units for each zone. No ductwork needed. Most efficient option.',
    highlights: ['No ductwork required', 'Zone-by-zone control', 'Highest efficiency'],
  },
  {
    id: 'central-ducted',
    title: 'Central Ducted System',
    description: 'Uses existing ductwork to distribute air throughout your home.',
    highlights: ['Uses existing ducts', 'Whole-home coverage', 'Hidden indoor units'],
  },
  {
    id: 'hybrid',
    title: 'Hybrid System',
    description: 'Combines mini-splits with ducted units for maximum flexibility.',
    highlights: ['Best of both worlds', 'Flexible zoning', 'Optimal coverage'],
  },
];

const efficiencyLevels = [
  {
    id: 'standard',
    title: 'Standard Efficiency',
    description: 'Meets minimum requirements. Good value for budget-conscious buyers.',
    rebate: 'Base rebate: $500-$1,250',
  },
  {
    id: 'high',
    title: 'High Efficiency',
    description: 'Better performance and lower operating costs. Qualifies for enhanced rebates.',
    rebate: 'Enhanced rebate: $1,000-$2,500',
    badge: 'Recommended',
  },
  {
    id: 'ultra',
    title: 'Ultra-High Efficiency',
    description: 'Top-tier performance. Maximum rebates and lowest energy bills.',
    rebate: 'Maximum rebate: $1,500-$4,000',
    badge: 'Best Savings',
  },
];

const EquipmentStep: React.FC = () => {
  const { wizardData, updateEquipment, goToNextStep, goToPreviousStep } = useWizard();
  const { equipment } = wizardData;

  const isComplete = equipment.brand && equipment.systemType && equipment.efficiencyLevel;

  const handleBrandSelect = (brandId: string) => {
    const brand = brands.find(b => b.id === brandId);
    updateEquipment({ 
      brand: brandId,
      brandTier: brand?.tier || null,
    });
  };

  return (
    <div className="wizard-step">
      <div className="wizard-step__header">
        <h2 className="wizard-step__title">Choose Your Equipment</h2>
        <p className="wizard-step__subtitle">
          Select your preferred brand, system type, and efficiency level. Higher efficiency means more savings.
        </p>
      </div>

      {/* Brand Selection */}
      <div className="wizard-step__section">
        <h3 className="wizard-step__section-title">Select a Brand</h3>
        
        {/* Brand Tiers */}
        {(['budget', 'mid-range', 'premium'] as const).map((tier) => {
          const tierBrands = getBrandsByTier(tier);
          const tierInfo = brandTiers[tier];
          
          return (
            <div key={tier} className="wizard-step__brand-tier">
              <div className="wizard-step__tier-header">
                <span className={`wizard-step__tier-badge wizard-step__tier-badge--${tier}`}>
                  {tierInfo.name}
                </span>
                <span className="wizard-step__tier-desc">{tierInfo.description}</span>
              </div>
              <div className="wizard-step__brands-row">
                {tierBrands.map((brand) => (
                  <button
                    key={brand.id}
                    type="button"
                    className={`wizard-step__brand-btn ${equipment.brand === brand.id ? 'selected' : ''}`}
                    onClick={() => handleBrandSelect(brand.id)}
                  >
                    <span className="wizard-step__brand-name">{brand.name}</span>
                    <span className="wizard-step__brand-warranty">{brand.warranty}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* System Type */}
      <div className="wizard-step__section">
        <h3 className="wizard-step__section-title">System Type</h3>
        <div className="selection-cards-grid">
          {systemTypes.map((system) => (
            <SelectionCard
              key={system.id}
              id={system.id}
              title={system.title}
              description={system.description}
              highlights={system.highlights}
              selected={equipment.systemType === system.id}
              onClick={(id) => updateEquipment({ systemType: id })}
            />
          ))}
        </div>
      </div>

      {/* Efficiency Level */}
      <div className="wizard-step__section">
        <h3 className="wizard-step__section-title">Efficiency Level</h3>
        <p className="wizard-step__section-hint">
          Higher efficiency = larger rebates + lower energy bills
        </p>
        <div className="selection-cards-grid">
          {efficiencyLevels.map((level) => (
            <SelectionCard
              key={level.id}
              id={level.id}
              title={level.title}
              description={level.description}
              badge={level.badge}
              highlights={[level.rebate]}
              selected={equipment.efficiencyLevel === level.id}
              onClick={(id) => updateEquipment({ efficiencyLevel: id })}
            />
          ))}
        </div>
      </div>

      <NavigationButtons
        onBack={goToPreviousStep}
        onNext={goToNextStep}
        nextDisabled={!isComplete}
      />
    </div>
  );
};

export default EquipmentStep;

