import React from 'react';
import './PrivacyNotice.css';

interface PrivacyNoticeProps {
  variant?: 'banner' | 'inline' | 'compact';
}

const PrivacyNotice: React.FC<PrivacyNoticeProps> = ({ variant = 'inline' }) => {
  if (variant === 'banner') {
    return (
      <div className="privacy-notice privacy-notice--banner">
        <div className="privacy-notice__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <div className="privacy-notice__content">
          <h4 className="privacy-notice__title">Your Privacy Matters</h4>
          <p className="privacy-notice__text">
            Browse freely without sharing any personal information. We only ask for your details 
            if you decide to proceed with a quote or booking.
          </p>
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="privacy-notice privacy-notice--compact">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        <span>Your information is secure and private</span>
      </div>
    );
  }

  return (
    <div className="privacy-notice privacy-notice--inline">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
      <p>
        <strong>Privacy First:</strong> Your information will not be shared with third parties 
        unless you explicitly agree at the end of this process.
      </p>
    </div>
  );
};

export default PrivacyNotice;

