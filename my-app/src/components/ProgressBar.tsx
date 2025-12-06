import React from 'react';
import { useWizard } from '../context/WizardContext';
import './ProgressBar.css';

const steps = [
  { id: 0, name: 'Service', shortName: 'Service' },
  { id: 1, name: 'Home Details', shortName: 'Home' },
  { id: 2, name: 'Equipment', shortName: 'Equipment' },
  { id: 3, name: 'Rebates', shortName: 'Rebates' },
  { id: 4, name: 'Timeline', shortName: 'Timeline' },
  { id: 5, name: 'Summary', shortName: 'Summary' },
  { id: 6, name: 'Contact', shortName: 'Contact' },
];

interface ProgressBarProps {
  onStepClick?: (step: number) => void;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ onStepClick }) => {
  const { wizardData } = useWizard();
  const { currentStep, completedSteps } = wizardData;

  const handleStepClick = (stepId: number) => {
    if (onStepClick && (completedSteps.includes(stepId) || stepId < currentStep)) {
      onStepClick(stepId);
    }
  };

  return (
    <div className="progress-bar">
      <div className="progress-bar__container">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id);
          const isCurrent = currentStep === step.id;
          const isClickable = isCompleted || step.id < currentStep;

          return (
            <React.Fragment key={step.id}>
              <div
                className={`progress-bar__step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${isClickable ? 'clickable' : ''}`}
                onClick={() => handleStepClick(step.id)}
              >
                <div className="progress-bar__step-circle">
                  {isCompleted ? (
                    <svg className="progress-bar__check" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <span>{step.id + 1}</span>
                  )}
                </div>
                <span className="progress-bar__step-name">{step.shortName}</span>
              </div>
              {index < steps.length - 1 && (
                <div className={`progress-bar__connector ${completedSteps.includes(step.id) ? 'completed' : ''}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
      <div className="progress-bar__mobile">
        <span className="progress-bar__mobile-text">
          Step {currentStep + 1} of {steps.length}: {steps[currentStep]?.name}
        </span>
        <div className="progress-bar__mobile-bar">
          <div
            className="progress-bar__mobile-fill"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;

