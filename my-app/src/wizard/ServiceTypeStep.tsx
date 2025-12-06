import React from 'react';
import { useWizard } from '../context/WizardContext';
import SelectionCard from '../components/SelectionCard';
import NavigationButtons from '../components/NavigationButtons';
import PrivacyNotice from '../components/PrivacyNotice';
import './WizardStep.css';

const serviceTypes = [
  {
    id: 'new-ac',
    title: 'Install New AC',
    description: 'Add air conditioning to a home without an existing cooling system.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    id: 'replace-ac',
    title: 'Replace Existing AC',
    description: 'Upgrade or replace your current air conditioning system.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M21 12a9 9 0 1 1-9-9M21 3v9h-9" />
      </svg>
    ),
  },
  {
    id: 'new-heat-pump',
    title: 'Install New Heat Pump',
    description: 'Energy-efficient heating and cooling in one system.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2v8M12 22v-4M4.93 10.93l2.83-2.83M16.24 6.76l2.83-2.83M2 12h4M18 12h4M4.93 13.07l2.83 2.83M16.24 17.24l2.83 2.83" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    badge: 'Popular',
  },
  {
    id: 'replace-heat-pump',
    title: 'Replace Existing Heat Pump',
    description: 'Upgrade your current heat pump to a newer, more efficient model.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M21 12a9 9 0 1 1-9-9M21 3v9h-9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    id: 'oil-to-heat-pump',
    title: 'Convert Oil/Gas to Heat Pump',
    description: 'Switch from fossil fuels to an efficient heat pump system. Maximum rebates available!',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    badge: 'Best Rebates',
  },
  {
    id: 'add-zones',
    title: 'Add Zones to Existing System',
    description: 'Expand your current system with additional indoor units for better coverage.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
];

const ServiceTypeStep: React.FC = () => {
  const { wizardData, updateServiceType, goToNextStep } = useWizard();

  const handleSelect = (id: string) => {
    updateServiceType(id);
  };

  const handleNext = () => {
    if (wizardData.serviceType) {
      goToNextStep();
    }
  };

  return (
    <div className="wizard-step">
      <div className="wizard-step__header">
        <h2 className="wizard-step__title">What would you like to do?</h2>
        <p className="wizard-step__subtitle">
          Select the service that best describes your project. This helps us provide accurate pricing and timeline estimates.
        </p>
      </div>

      <PrivacyNotice variant="banner" />

      <div className="selection-cards-grid">
        {serviceTypes.map((service) => (
          <SelectionCard
            key={service.id}
            id={service.id}
            title={service.title}
            description={service.description}
            icon={service.icon}
            badge={service.badge}
            selected={wizardData.serviceType === service.id}
            onClick={handleSelect}
          />
        ))}
      </div>

      <NavigationButtons
        showBack={false}
        onNext={handleNext}
        nextDisabled={!wizardData.serviceType}
        nextLabel="Continue"
      />
    </div>
  );
};

export default ServiceTypeStep;

