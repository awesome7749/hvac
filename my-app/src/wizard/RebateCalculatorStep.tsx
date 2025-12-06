import React from 'react';
import { useWizard } from '../context/WizardContext';
import NavigationButtons from '../components/NavigationButtons';
import { massSaveInfo } from '../data/rebates';
import './WizardStep.css';

const RebateCalculatorStep: React.FC = () => {
  const { wizardData, goToNextStep, goToPreviousStep } = useWizard();
  const { pricing, serviceType, equipment, homeDetails } = wizardData;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const totalRebates = pricing.rebates.massSave + pricing.rebates.federalTaxCredit + pricing.rebates.fuelSwitchingBonus;
  const isHeatPump = serviceType?.includes('heat-pump');
  const isFuelSwitch = serviceType === 'oil-to-heat-pump';

  return (
    <div className="wizard-step">
      <div className="wizard-step__header">
        <h2 className="wizard-step__title">Your Rebates & Savings</h2>
        <p className="wizard-step__subtitle">
          Based on your selections, here's what you can save through Mass Save and federal tax credits.
        </p>
      </div>

      {/* Price Breakdown Card */}
      <div className="wizard-step__breakdown-card">
        <div className="wizard-step__breakdown-row">
          <span className="wizard-step__breakdown-label">Equipment & Installation</span>
          <span className="wizard-step__breakdown-value">
            {formatPrice(pricing.basePrice.min)} - {formatPrice(pricing.basePrice.max)}
          </span>
        </div>

        <div className="wizard-step__breakdown-divider" />

        <div className="wizard-step__breakdown-section">
          <span className="wizard-step__breakdown-section-title">Rebates & Credits</span>

          {pricing.rebates.massSave > 0 && (
            <div className="wizard-step__breakdown-row wizard-step__breakdown-row--rebate">
              <div className="wizard-step__breakdown-rebate-info">
                <span className="wizard-step__breakdown-label">Mass Save Rebate</span>
                <span className="wizard-step__breakdown-hint">
                  {isHeatPump ? 'Heat pump' : 'AC'} - {equipment.efficiencyLevel} efficiency
                </span>
              </div>
              <span className="wizard-step__breakdown-value wizard-step__breakdown-value--green">
                -{formatPrice(pricing.rebates.massSave)}
              </span>
            </div>
          )}

          {pricing.rebates.fuelSwitchingBonus > 0 && (
            <div className="wizard-step__breakdown-row wizard-step__breakdown-row--rebate">
              <div className="wizard-step__breakdown-rebate-info">
                <span className="wizard-step__breakdown-label">Fuel Switching Bonus</span>
                <span className="wizard-step__breakdown-hint">
                  Converting from {homeDetails.currentFuelType}
                </span>
              </div>
              <span className="wizard-step__breakdown-value wizard-step__breakdown-value--green">
                -{formatPrice(pricing.rebates.fuelSwitchingBonus)}
              </span>
            </div>
          )}

          {pricing.rebates.federalTaxCredit > 0 && (
            <div className="wizard-step__breakdown-row wizard-step__breakdown-row--rebate">
              <div className="wizard-step__breakdown-rebate-info">
                <span className="wizard-step__breakdown-label">Federal Tax Credit</span>
                <span className="wizard-step__breakdown-hint">
                  30% of cost, up to $2,000
                </span>
              </div>
              <span className="wizard-step__breakdown-value wizard-step__breakdown-value--green">
                -{formatPrice(pricing.rebates.federalTaxCredit)}
              </span>
            </div>
          )}
        </div>

        <div className="wizard-step__breakdown-divider" />

        <div className="wizard-step__breakdown-row wizard-step__breakdown-row--total">
          <span className="wizard-step__breakdown-label">Estimated Final Cost</span>
          <span className="wizard-step__breakdown-value wizard-step__breakdown-value--primary">
            {formatPrice(pricing.finalPrice.min)} - {formatPrice(pricing.finalPrice.max)}
          </span>
        </div>

        {totalRebates > 0 && (
          <div className="wizard-step__savings-banner">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span>You're saving up to <strong>{formatPrice(totalRebates)}</strong> in rebates!</span>
          </div>
        )}
      </div>

      {/* Mass Save Info */}
      <div className="wizard-step__info-card">
        <div className="wizard-step__info-header">
          <h3>About Mass Save</h3>
          <a href={massSaveInfo.website} target="_blank" rel="noopener noreferrer" className="wizard-step__info-link">
            Visit Mass Save →
          </a>
        </div>
        <p className="wizard-step__info-text">{massSaveInfo.description}</p>
        
        <div className="wizard-step__info-grid">
          <div className="wizard-step__info-item">
            <h4>Eligibility</h4>
            <ul>
              {massSaveInfo.eligibility.slice(0, 3).map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          
          <div className="wizard-step__info-item">
            <h4>0% HEAT Loan</h4>
            <p>{massSaveInfo.heatLoan.description}</p>
            <p><strong>Term:</strong> {massSaveInfo.heatLoan.term}</p>
          </div>
        </div>

        {isFuelSwitch && (
          <div className="wizard-step__info-highlight">
            <strong>Fuel Switching Bonus:</strong> Because you're converting from {homeDetails.currentFuelType}, 
            you qualify for an additional rebate of up to {formatPrice(pricing.rebates.fuelSwitchingBonus)}!
          </div>
        )}
      </div>

      <NavigationButtons
        onBack={goToPreviousStep}
        onNext={goToNextStep}
      />
    </div>
  );
};

export default RebateCalculatorStep;

