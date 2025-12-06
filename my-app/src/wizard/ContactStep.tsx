import React, { useState } from 'react';
import { useWizard } from '../context/WizardContext';
import NavigationButtons from '../components/NavigationButtons';
import PrivacyNotice from '../components/PrivacyNotice';
import './WizardStep.css';

type ActionType = 'quote' | 'booking' | 'purchase' | null;

const ContactStep: React.FC = () => {
  const { wizardData, updateContactInfo, goToPreviousStep } = useWizard();
  const { contactInfo, pricing } = wizardData;
  
  const [selectedAction, setSelectedAction] = useState<ActionType>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const isFormValid = 
    contactInfo.name.trim() !== '' &&
    contactInfo.email.trim() !== '' &&
    contactInfo.phone.trim() !== '' &&
    contactInfo.address.trim() !== '' &&
    contactInfo.city.trim() !== '' &&
    contactInfo.zip.trim() !== '' &&
    contactInfo.agreedToContact;

  const handleSubmit = async () => {
    if (!isFormValid || !selectedAction) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const endpoint = selectedAction === 'booking' ? '/api/booking' : '/api/quote';
      const response = await fetch(`http://localhost:8080${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...wizardData,
          actionType: selectedAction,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit request');
      }

      setIsSubmitted(true);
    } catch (err) {
      setError('Something went wrong. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="wizard-step">
        <div className="wizard-step__success">
          <div className="wizard-step__success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h2>Thank You!</h2>
          <p>
            {selectedAction === 'booking' 
              ? 'Your site assessment request has been submitted. We\'ll contact you within 24 hours to confirm your appointment.'
              : 'Your quote request has been received. We\'ll send you a detailed quote within 24 hours.'}
          </p>
          <div className="wizard-step__success-details">
            <p><strong>What happens next:</strong></p>
            <ul>
              <li>You'll receive a confirmation email shortly</li>
              <li>Our team will review your project details</li>
              <li>We'll contact you at your preferred time</li>
            </ul>
          </div>
          <p className="wizard-step__success-contact">
            Questions? Call us at <a href="tel:+1234567890">(123) 456-7890</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="wizard-step">
      <div className="wizard-step__header">
        <h2 className="wizard-step__title">How Would You Like to Proceed?</h2>
        <p className="wizard-step__subtitle">
          Choose an option below and provide your contact information.
        </p>
      </div>

      {/* Action Selection */}
      <div className="wizard-step__action-cards">
        <div 
          className={`wizard-step__action-card ${selectedAction === 'quote' ? 'selected' : ''}`}
          onClick={() => setSelectedAction('quote')}
        >
          <div className="wizard-step__action-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </div>
          <h4>Get a Detailed Quote</h4>
          <p>Receive a comprehensive quote via email with exact pricing and specifications.</p>
          <span className="wizard-step__action-time">Response within 24 hours</span>
        </div>

        <div 
          className={`wizard-step__action-card ${selectedAction === 'booking' ? 'selected' : ''}`}
          onClick={() => setSelectedAction('booking')}
        >
          <div className="wizard-step__action-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <h4>Book Site Assessment</h4>
          <p>Schedule a free in-home evaluation with one of our HVAC specialists.</p>
          <span className="wizard-step__action-time">Appointments available this week</span>
        </div>

        <div 
          className={`wizard-step__action-card ${selectedAction === 'purchase' ? 'selected' : ''}`}
          onClick={() => setSelectedAction('purchase')}
        >
          <div className="wizard-step__action-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <h4>Ready to Start</h4>
          <p>Lock in your price with a small deposit. We'll schedule your project right away.</p>
          <span className="wizard-step__action-price">
            Estimated: {formatPrice(pricing.finalPrice.min)} - {formatPrice(pricing.finalPrice.max)}
          </span>
        </div>
      </div>

      {/* Contact Form */}
      {selectedAction && (
        <div className="wizard-step__contact-form">
          <h3>Your Contact Information</h3>
          
          <PrivacyNotice variant="inline" />

          <div className="wizard-step__form-grid">
            <div className="wizard-step__form-field">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                value={contactInfo.name}
                onChange={(e) => updateContactInfo({ name: e.target.value })}
                placeholder="John Smith"
                required
              />
            </div>

            <div className="wizard-step__form-field">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                value={contactInfo.email}
                onChange={(e) => updateContactInfo({ email: e.target.value })}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="wizard-step__form-field">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                value={contactInfo.phone}
                onChange={(e) => updateContactInfo({ phone: e.target.value })}
                placeholder="(555) 123-4567"
                required
              />
            </div>

            <div className="wizard-step__form-field">
              <label htmlFor="preferredContact">Preferred Contact Method</label>
              <select
                id="preferredContact"
                value={contactInfo.preferredContact}
                onChange={(e) => updateContactInfo({ preferredContact: e.target.value })}
              >
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="text">Text Message</option>
              </select>
            </div>

            <div className="wizard-step__form-field wizard-step__form-field--full">
              <label htmlFor="address">Street Address *</label>
              <input
                type="text"
                id="address"
                value={contactInfo.address}
                onChange={(e) => updateContactInfo({ address: e.target.value })}
                placeholder="123 Main Street"
                required
              />
            </div>

            <div className="wizard-step__form-field">
              <label htmlFor="city">City *</label>
              <input
                type="text"
                id="city"
                value={contactInfo.city}
                onChange={(e) => updateContactInfo({ city: e.target.value })}
                placeholder="Boston"
                required
              />
            </div>

            <div className="wizard-step__form-field wizard-step__form-field--small">
              <label htmlFor="state">State</label>
              <input
                type="text"
                id="state"
                value={contactInfo.state}
                disabled
              />
            </div>

            <div className="wizard-step__form-field wizard-step__form-field--small">
              <label htmlFor="zip">ZIP Code *</label>
              <input
                type="text"
                id="zip"
                value={contactInfo.zip}
                onChange={(e) => updateContactInfo({ zip: e.target.value })}
                placeholder="02101"
                required
              />
            </div>

            <div className="wizard-step__form-field wizard-step__form-field--full">
              <label htmlFor="bestTime">Best Time to Reach You</label>
              <select
                id="bestTime"
                value={contactInfo.bestTime}
                onChange={(e) => updateContactInfo({ bestTime: e.target.value })}
              >
                <option value="">Any time</option>
                <option value="morning">Morning (8am - 12pm)</option>
                <option value="afternoon">Afternoon (12pm - 5pm)</option>
                <option value="evening">Evening (5pm - 8pm)</option>
              </select>
            </div>
          </div>

          {/* Consent */}
          <div className="wizard-step__consent">
            <label className="wizard-step__checkbox">
              <input
                type="checkbox"
                checked={contactInfo.agreedToContact}
                onChange={(e) => updateContactInfo({ agreedToContact: e.target.checked })}
              />
              <span className="wizard-step__checkbox-mark"></span>
              <span className="wizard-step__checkbox-label">
                I agree to be contacted about this quote. I understand my information will only be used 
                to process my request and will not be shared with third parties.
              </span>
            </label>
          </div>

          {error && (
            <div className="wizard-step__error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}
        </div>
      )}

      <NavigationButtons
        onBack={goToPreviousStep}
        onNext={handleSubmit}
        nextLabel={
          selectedAction === 'quote' ? 'Submit Quote Request' :
          selectedAction === 'booking' ? 'Book Assessment' :
          selectedAction === 'purchase' ? 'Continue to Payment' :
          'Select an Option'
        }
        nextDisabled={!selectedAction || !isFormValid}
        loading={isSubmitting}
      />
    </div>
  );
};

export default ContactStep;

