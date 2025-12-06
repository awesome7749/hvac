import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__background">
          <div className="hero__gradient" />
        </div>
        <div className="hero__content">
          <div className="hero__badge">Massachusetts HVAC Specialists</div>
          <h1 className="hero__title">
            Comfort Made <span className="hero__highlight">Simple</span>
          </h1>
          <p className="hero__subtitle">
            Get transparent pricing, maximize your Mass Save rebates, and enjoy a hassle-free 
            installation experience. No surprises, just comfort.
          </p>
          <div className="hero__cta">
            <Link to="/wizard" className="hero__btn hero__btn--primary">
              Start Your Project
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="/mass-save" className="hero__btn hero__btn--secondary">
              Learn About Rebates
            </Link>
          </div>
          <div className="hero__trust">
            <div className="hero__trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>Licensed & Insured</span>
            </div>
            <div className="hero__trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span>Mass Save Partner</span>
            </div>
            <div className="hero__trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span>Privacy First</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            Our guided process makes getting a new HVAC system easy and transparent
          </p>
          <div className="steps">
            <div className="step">
              <div className="step__number">1</div>
              <h3 className="step__title">Tell Us About Your Project</h3>
              <p className="step__description">
                Answer a few simple questions about your home and what you're looking for. 
                No personal information required.
              </p>
            </div>
            <div className="step">
              <div className="step__number">2</div>
              <h3 className="step__title">See Your Options & Pricing</h3>
              <p className="step__description">
                Get instant price estimates with rebates calculated automatically. 
                Compare brands and efficiency levels.
              </p>
            </div>
            <div className="step">
              <div className="step__number">3</div>
              <h3 className="step__title">Choose How to Proceed</h3>
              <p className="step__description">
                Request a detailed quote, book a site assessment, or start your project. 
                Only then do we need your contact info.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="services__grid">
            <div className="service-card">
              <div className="service-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2v8M12 22v-4M4.93 10.93l2.83-2.83M16.24 6.76l2.83-2.83M2 12h4M18 12h4M4.93 13.07l2.83 2.83M16.24 17.24l2.83 2.83" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3>Heat Pump Installation</h3>
              <p>Energy-efficient heating and cooling in one system. Qualify for maximum rebates.</p>
            </div>
            <div className="service-card">
              <div className="service-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
              </div>
              <h3>AC Installation</h3>
              <p>Stay cool with a new air conditioning system. We handle everything from permits to installation.</p>
            </div>
            <div className="service-card">
              <div className="service-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3>Oil to Heat Pump Conversion</h3>
              <p>Switch from oil and get the highest rebates available. We handle tank removal too.</p>
            </div>
            <div className="service-card">
              <div className="service-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </svg>
              </div>
              <h3>Multi-Zone Systems</h3>
              <p>Individual temperature control for each room. Perfect for homes with varying needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rebates CTA */}
      <section className="rebates-cta">
        <div className="container">
          <div className="rebates-cta__content">
            <div className="rebates-cta__text">
              <h2>Save Up to $10,000+ with Mass Save</h2>
              <p>
                Massachusetts residents can receive generous rebates for energy-efficient HVAC systems. 
                We handle all the paperwork for you.
              </p>
              <ul className="rebates-cta__list">
                <li>Up to $4,000 for heat pump installations</li>
                <li>Additional $2,000 for fuel switching</li>
                <li>30% federal tax credit (up to $2,000)</li>
                <li>0% interest HEAT loans available</li>
              </ul>
              <Link to="/mass-save" className="rebates-cta__link">
                Learn more about rebates →
              </Link>
            </div>
            <div className="rebates-cta__card">
              <div className="rebates-cta__card-header">Example Savings</div>
              <div className="rebates-cta__card-row">
                <span>Heat Pump System</span>
                <span>$12,000</span>
              </div>
              <div className="rebates-cta__card-row rebates-cta__card-row--rebate">
                <span>Mass Save Rebate</span>
                <span>-$4,000</span>
              </div>
              <div className="rebates-cta__card-row rebates-cta__card-row--rebate">
                <span>Fuel Switching Bonus</span>
                <span>-$2,000</span>
              </div>
              <div className="rebates-cta__card-row rebates-cta__card-row--rebate">
                <span>Federal Tax Credit</span>
                <span>-$2,000</span>
              </div>
              <div className="rebates-cta__card-divider" />
              <div className="rebates-cta__card-row rebates-cta__card-row--total">
                <span>Your Cost</span>
                <span>$4,000</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="brands">
        <div className="container">
          <h2 className="section-title">Brands We Install</h2>
          <p className="section-subtitle">We work with top manufacturers to offer options for every budget</p>
          <div className="brands__grid">
            <div className="brand-logo">Daikin</div>
            <div className="brand-logo">Bosch</div>
            <div className="brand-logo">Goodman</div>
            <div className="brand-logo">Gree</div>
            <div className="brand-logo">TCL</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Get your personalized quote in minutes. No commitment, no pressure.</p>
          <Link to="/wizard" className="final-cta__btn">
            Start Your Project
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

