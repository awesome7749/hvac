import React from 'react';
import './NavigationButtons.css';

interface NavigationButtonsProps {
  onBack?: () => void;
  onNext?: () => void;
  onSkip?: () => void;
  backLabel?: string;
  nextLabel?: string;
  skipLabel?: string;
  showBack?: boolean;
  showNext?: boolean;
  showSkip?: boolean;
  nextDisabled?: boolean;
  loading?: boolean;
}

const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  onBack,
  onNext,
  onSkip,
  backLabel = 'Back',
  nextLabel = 'Continue',
  skipLabel = 'Skip',
  showBack = true,
  showNext = true,
  showSkip = false,
  nextDisabled = false,
  loading = false,
}) => {
  return (
    <div className="navigation-buttons">
      <div className="navigation-buttons__left">
        {showBack && onBack && (
          <button
            type="button"
            className="navigation-buttons__btn navigation-buttons__btn--back"
            onClick={onBack}
            disabled={loading}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {backLabel}
          </button>
        )}
      </div>

      <div className="navigation-buttons__right">
        {showSkip && onSkip && (
          <button
            type="button"
            className="navigation-buttons__btn navigation-buttons__btn--skip"
            onClick={onSkip}
            disabled={loading}
          >
            {skipLabel}
          </button>
        )}

        {showNext && onNext && (
          <button
            type="button"
            className="navigation-buttons__btn navigation-buttons__btn--next"
            onClick={onNext}
            disabled={nextDisabled || loading}
          >
            {loading ? (
              <span className="navigation-buttons__loading">
                <span className="navigation-buttons__spinner" />
                Processing...
              </span>
            ) : (
              <>
                {nextLabel}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default NavigationButtons;

