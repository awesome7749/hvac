import React from 'react';
import { useWizard } from '../context/WizardContext';
import NavigationButtons from '../components/NavigationButtons';
import './WizardStep.css';

const propertyTypes = [
  { id: 'single-family', title: 'Single Family Home', icon: '🏠' },
  { id: 'condo', title: 'Condo / Townhouse', icon: '🏢' },
  { id: 'multi-family', title: 'Multi-Family (2-4 units)', icon: '🏘️' },
  { id: 'other', title: 'Other', icon: '🏗️' },
];

const squareFootageOptions = [
  { id: 'small', label: 'Under 1,000 sq ft' },
  { id: 'medium-small', label: '1,000 - 1,500 sq ft' },
  { id: 'medium', label: '1,500 - 2,000 sq ft' },
  { id: 'medium-large', label: '2,000 - 2,500 sq ft' },
  { id: 'large', label: '2,500 - 3,500 sq ft' },
  { id: 'xlarge', label: 'Over 3,500 sq ft' },
];

const floorOptions = [
  { id: 1, label: '1 floor' },
  { id: 2, label: '2 floors' },
  { id: 3, label: '3 floors' },
  { id: 4, label: '4+ floors' },
];

const zoneOptions = [
  { id: 1, label: '1 zone' },
  { id: 2, label: '2 zones' },
  { id: 3, label: '3 zones' },
  { id: 4, label: '4 zones' },
  { id: 5, label: '5+ zones' },
];

const fuelTypes = [
  { id: 'oil', label: 'Oil', icon: '🛢️' },
  { id: 'gas', label: 'Natural Gas', icon: '🔥' },
  { id: 'propane', label: 'Propane', icon: '⛽' },
  { id: 'electric', label: 'Electric', icon: '⚡' },
];

const insulationOptions = [
  { id: 'poor', label: 'Poor (drafty, old windows)' },
  { id: 'average', label: 'Average' },
  { id: 'good', label: 'Good (newer construction)' },
  { id: 'excellent', label: 'Excellent (recently upgraded)' },
];

const homeAgeOptions = [
  { id: 'new', label: 'Built after 2000' },
  { id: 'modern', label: 'Built 1980-2000' },
  { id: 'older', label: 'Built 1950-1980' },
  { id: 'historic', label: 'Built before 1950' },
];

const HomeAssessmentStep: React.FC = () => {
  const { wizardData, updateHomeDetails, goToNextStep, goToPreviousStep } = useWizard();
  const { homeDetails, serviceType } = wizardData;

  const showFuelType = serviceType === 'oil-to-heat-pump' || serviceType?.includes('heat-pump');

  const isComplete = 
    homeDetails.propertyType &&
    homeDetails.squareFootage &&
    homeDetails.floors &&
    homeDetails.zones &&
    homeDetails.insulationQuality &&
    homeDetails.homeAge &&
    (!showFuelType || homeDetails.currentFuelType);

  return (
    <div className="wizard-step">
      <div className="wizard-step__header">
        <h2 className="wizard-step__title">Tell us about your home</h2>
        <p className="wizard-step__subtitle">
          These details help us recommend the right system size and calculate accurate pricing.
        </p>
      </div>

      {/* Property Type */}
      <div className="wizard-step__section">
        <h3 className="wizard-step__section-title">Property Type</h3>
        <div className="wizard-step__options-grid wizard-step__options-grid--4">
          {propertyTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              className={`wizard-step__option-btn ${homeDetails.propertyType === type.id ? 'selected' : ''}`}
              onClick={() => updateHomeDetails({ propertyType: type.id })}
            >
              <span className="wizard-step__option-icon">{type.icon}</span>
              <span>{type.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Square Footage */}
      <div className="wizard-step__section">
        <h3 className="wizard-step__section-title">Approximate Square Footage</h3>
        <div className="wizard-step__options-grid wizard-step__options-grid--3">
          {squareFootageOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`wizard-step__option-btn ${homeDetails.squareFootage === option.id ? 'selected' : ''}`}
              onClick={() => updateHomeDetails({ squareFootage: option.id })}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Floors and Zones */}
      <div className="wizard-step__row">
        <div className="wizard-step__section wizard-step__section--half">
          <h3 className="wizard-step__section-title">Number of Floors</h3>
          <div className="wizard-step__options-row">
            {floorOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`wizard-step__option-btn wizard-step__option-btn--small ${homeDetails.floors === option.id ? 'selected' : ''}`}
                onClick={() => updateHomeDetails({ floors: option.id })}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="wizard-step__section wizard-step__section--half">
          <h3 className="wizard-step__section-title">Zones Needed</h3>
          <div className="wizard-step__options-row">
            {zoneOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`wizard-step__option-btn wizard-step__option-btn--small ${homeDetails.zones === option.id ? 'selected' : ''}`}
                onClick={() => updateHomeDetails({ zones: option.id })}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Current Fuel Type (conditional) */}
      {showFuelType && (
        <div className="wizard-step__section">
          <h3 className="wizard-step__section-title">Current Heating Fuel</h3>
          <p className="wizard-step__section-hint">This affects your rebate eligibility</p>
          <div className="wizard-step__options-grid wizard-step__options-grid--4">
            {fuelTypes.map((type) => (
              <button
                key={type.id}
                type="button"
                className={`wizard-step__option-btn ${homeDetails.currentFuelType === type.id ? 'selected' : ''}`}
                onClick={() => updateHomeDetails({ currentFuelType: type.id })}
              >
                <span className="wizard-step__option-icon">{type.icon}</span>
                <span>{type.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Insulation Quality */}
      <div className="wizard-step__section">
        <h3 className="wizard-step__section-title">Insulation Quality</h3>
        <div className="wizard-step__options-grid wizard-step__options-grid--2">
          {insulationOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`wizard-step__option-btn ${homeDetails.insulationQuality === option.id ? 'selected' : ''}`}
              onClick={() => updateHomeDetails({ insulationQuality: option.id })}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Home Age */}
      <div className="wizard-step__section">
        <h3 className="wizard-step__section-title">When was your home built?</h3>
        <div className="wizard-step__options-grid wizard-step__options-grid--4">
          {homeAgeOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`wizard-step__option-btn ${homeDetails.homeAge === option.id ? 'selected' : ''}`}
              onClick={() => updateHomeDetails({ homeAge: option.id })}
            >
              {option.label}
            </button>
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

export default HomeAssessmentStep;

