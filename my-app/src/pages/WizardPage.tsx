import React from 'react';
import { useWizard } from '../context/WizardContext';
import ProgressBar from '../components/ProgressBar';
import PriceEstimator from '../components/PriceEstimator';
import ServiceTypeStep from '../wizard/ServiceTypeStep';
import HomeAssessmentStep from '../wizard/HomeAssessmentStep';
import EquipmentStep from '../wizard/EquipmentStep';
import RebateCalculatorStep from '../wizard/RebateCalculatorStep';
import TimelineStep from '../wizard/TimelineStep';
import SummaryStep from '../wizard/SummaryStep';
import ContactStep from '../wizard/ContactStep';
import './WizardPage.css';

const steps = [
  ServiceTypeStep,
  HomeAssessmentStep,
  EquipmentStep,
  RebateCalculatorStep,
  TimelineStep,
  SummaryStep,
  ContactStep,
];

const WizardPage: React.FC = () => {
  const { wizardData, setCurrentStep } = useWizard();
  const { currentStep } = wizardData;

  const CurrentStepComponent = steps[currentStep] || ServiceTypeStep;

  const handleStepClick = (step: number) => {
    setCurrentStep(step);
  };

  return (
    <div className="wizard-page">
      <div className="wizard-page__container">
        <ProgressBar onStepClick={handleStepClick} />
        
        <div className="wizard-page__content">
          <div className="wizard-page__main">
            <CurrentStepComponent />
          </div>
          
          <aside className="wizard-page__sidebar">
            <PriceEstimator />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default WizardPage;

