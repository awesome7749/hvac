import React from 'react';
import { useWizard } from '../context/WizardContext';
import NavigationButtons from '../components/NavigationButtons';
import { getBrandById } from '../data/brands';
import './WizardStep.css';

const serviceTypeLabels: Record<string, string> = {
  'new-ac': 'New AC Installation',
  'replace-ac': 'AC Replacement',
  'new-heat-pump': 'New Heat Pump Installation',
  'replace-heat-pump': 'Heat Pump Replacement',
  'oil-to-heat-pump': 'Oil to Heat Pump Conversion',
  'add-zones': 'Add Zones to Existing System',
};

const systemTypeLabels: Record<string, string> = {
  'mini-split': 'Ductless Mini-Split',
  'central-ducted': 'Central Ducted System',
  'hybrid': 'Hybrid System',
};

const efficiencyLabels: Record<string, string> = {
  'standard': 'Standard Efficiency',
  'high': 'High Efficiency',
  'ultra': 'Ultra-High Efficiency',
};

const SummaryStep: React.FC = () => {
  const { wizardData, goToNextStep, goToPreviousStep, setCurrentStep } = useWizard();
  const { serviceType, homeDetails, equipment, pricing, timeline } = wizardData;

  const brand = equipment.brand ? getBrandById(equipment.brand) : null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const totalRebates = pricing.rebates.massSave + pricing.rebates.federalTaxCredit + pricing.rebates.fuelSwitchingBonus;

  return (
    <div className="wizard-step">
      <div className="wizard-step__header">
        <h2 className="wizard-step__title">Project Summary</h2>
        <p className="wizard-step__subtitle">
          Review your selections before proceeding. Click any section to make changes.
        </p>
      </div>

      {/* Summary Sections */}
      <div className="wizard-step__summary-sections">
        
        {/* Service */}
        <div className="wizard-step__summary-section" onClick={() => setCurrentStep(0)}>
          <div className="wizard-step__summary-section-header">
            <h4>Service Type</h4>
            <button type="button" className="wizard-step__edit-btn">Edit</button>
          </div>
          <p>{serviceType ? serviceTypeLabels[serviceType] : 'Not selected'}</p>
        </div>

        {/* Home Details */}
        <div className="wizard-step__summary-section" onClick={() => setCurrentStep(1)}>
          <div className="wizard-step__summary-section-header">
            <h4>Home Details</h4>
            <button type="button" className="wizard-step__edit-btn">Edit</button>
          </div>
          <div className="wizard-step__summary-grid">
            <div>
              <span className="wizard-step__summary-label">Property</span>
              <span>{homeDetails.propertyType?.replace('-', ' ')}</span>
            </div>
            <div>
              <span className="wizard-step__summary-label">Size</span>
              <span>{homeDetails.squareFootage?.replace('-', ' ')}</span>
            </div>
            <div>
              <span className="wizard-step__summary-label">Floors</span>
              <span>{homeDetails.floors}</span>
            </div>
            <div>
              <span className="wizard-step__summary-label">Zones</span>
              <span>{homeDetails.zones}</span>
            </div>
          </div>
        </div>

        {/* Equipment */}
        <div className="wizard-step__summary-section" onClick={() => setCurrentStep(2)}>
          <div className="wizard-step__summary-section-header">
            <h4>Equipment</h4>
            <button type="button" className="wizard-step__edit-btn">Edit</button>
          </div>
          <div className="wizard-step__summary-grid">
            <div>
              <span className="wizard-step__summary-label">Brand</span>
              <span>{brand?.name || 'Not selected'}</span>
            </div>
            <div>
              <span className="wizard-step__summary-label">System</span>
              <span>{equipment.systemType ? systemTypeLabels[equipment.systemType] : 'Not selected'}</span>
            </div>
            <div>
              <span className="wizard-step__summary-label">Efficiency</span>
              <span>{equipment.efficiencyLevel ? efficiencyLabels[equipment.efficiencyLevel] : 'Not selected'}</span>
            </div>
            <div>
              <span className="wizard-step__summary-label">Warranty</span>
              <span>{brand?.warranty || '-'}</span>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="wizard-step__summary-section wizard-step__summary-section--pricing">
          <div className="wizard-step__summary-section-header">
            <h4>Pricing</h4>
          </div>
          <div className="wizard-step__pricing-breakdown">
            <div className="wizard-step__pricing-row">
              <span>Equipment & Installation</span>
              <span>{formatPrice(pricing.basePrice.min)} - {formatPrice(pricing.basePrice.max)}</span>
            </div>
            {totalRebates > 0 && (
              <>
                <div className="wizard-step__pricing-row wizard-step__pricing-row--rebate">
                  <span>Total Rebates & Credits</span>
                  <span>-{formatPrice(totalRebates)}</span>
                </div>
                <div className="wizard-step__pricing-row wizard-step__pricing-row--total">
                  <span>Estimated Final Cost</span>
                  <span>{formatPrice(pricing.finalPrice.min)} - {formatPrice(pricing.finalPrice.max)}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Timeline */}
        <div className="wizard-step__summary-section">
          <div className="wizard-step__summary-section-header">
            <h4>Timeline</h4>
          </div>
          <p>Estimated project duration: <strong>{timeline.totalWeeks} weeks</strong></p>
        </div>
      </div>

      {/* What's Included */}
      <div className="wizard-step__included">
        <h4>What's Included</h4>
        <ul>
          <li>Professional site assessment</li>
          <li>All permits and inspections</li>
          <li>Equipment and materials</li>
          <li>Professional installation</li>
          <li>System commissioning and testing</li>
          <li>Mass Save rebate paperwork</li>
          <li>Manufacturer warranty registration</li>
          <li>Post-installation support</li>
        </ul>
      </div>

      {/* CTA */}
      <div className="wizard-step__cta-section">
        <h3>Ready to proceed?</h3>
        <p>Choose how you'd like to move forward with your project.</p>
      </div>

      <NavigationButtons
        onBack={goToPreviousStep}
        onNext={goToNextStep}
        nextLabel="Continue to Options"
      />
    </div>
  );
};

export default SummaryStep;

