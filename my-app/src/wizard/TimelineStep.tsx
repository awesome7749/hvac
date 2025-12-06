import React, { useEffect } from 'react';
import { useWizard } from '../context/WizardContext';
import NavigationButtons from '../components/NavigationButtons';
import { getTimelineForService, getCurrentSeason, seasonalNotes } from '../data/timelines';
import './WizardStep.css';

const TimelineStep: React.FC = () => {
  const { wizardData, updateTimeline, goToNextStep, goToPreviousStep } = useWizard();
  const { serviceType } = wizardData;

  const timeline = serviceType ? getTimelineForService(serviceType) : null;
  const season = getCurrentSeason();
  const seasonNote = seasonalNotes[season];

  useEffect(() => {
    if (timeline) {
      updateTimeline({
        totalWeeks: timeline.totalWeeks,
        phases: timeline.phases.map(p => ({
          name: p.name,
          duration: p.duration,
          description: p.description,
        })),
      });
    }
  }, [timeline, updateTimeline]);

  if (!timeline) {
    return (
      <div className="wizard-step">
        <p>Please select a service type first.</p>
        <NavigationButtons onBack={goToPreviousStep} showNext={false} />
      </div>
    );
  }

  return (
    <div className="wizard-step">
      <div className="wizard-step__header">
        <h2 className="wizard-step__title">Your Project Timeline</h2>
        <p className="wizard-step__subtitle">
          Here's what to expect from start to finish. Total estimated time: <strong>{timeline.totalWeeks} weeks</strong>
        </p>
      </div>

      {/* Season Note */}
      <div className="wizard-step__season-note">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span>{seasonNote}</span>
      </div>

      {/* Timeline */}
      <div className="wizard-step__timeline">
        {timeline.phases.map((phase, index) => (
          <div key={phase.id} className="wizard-step__timeline-item">
            <div className="wizard-step__timeline-marker">
              <div className="wizard-step__timeline-dot">
                <span>{index + 1}</span>
              </div>
              {index < timeline.phases.length - 1 && (
                <div className="wizard-step__timeline-line" />
              )}
            </div>
            <div className="wizard-step__timeline-content">
              <div className="wizard-step__timeline-header">
                <h4 className="wizard-step__timeline-title">{phase.name}</h4>
                <span className="wizard-step__timeline-duration">{phase.duration}</span>
              </div>
              <p className="wizard-step__timeline-description">{phase.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Notes */}
      {timeline.notes.length > 0 && (
        <div className="wizard-step__notes">
          <h4>Good to know</h4>
          <ul>
            {timeline.notes.map((note, i) => (
              <li key={i}>{note}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Summary Card */}
      <div className="wizard-step__summary-card">
        <div className="wizard-step__summary-row">
          <span>Total Estimated Timeline</span>
          <strong>{timeline.totalWeeks} weeks</strong>
        </div>
        <div className="wizard-step__summary-row">
          <span>Number of Phases</span>
          <strong>{timeline.phases.length} phases</strong>
        </div>
        <div className="wizard-step__summary-row">
          <span>Installation Time</span>
          <strong>1-2 days</strong>
        </div>
      </div>

      <NavigationButtons
        onBack={goToPreviousStep}
        onNext={goToNextStep}
      />
    </div>
  );
};

export default TimelineStep;

