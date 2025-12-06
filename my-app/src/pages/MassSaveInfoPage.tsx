import React from 'react';
import { Link } from 'react-router-dom';
import { massSaveInfo } from '../data/rebates';
import './MassSaveInfoPage.css';

const MassSaveInfoPage: React.FC = () => {
  return (
    <div className="mass-save-page">
      <div className="mass-save-page__container">
        {/* Hero */}
        <section className="mass-save-hero">
          <h1>Mass Save Rebates</h1>
          <p>
            Massachusetts residents can save thousands on energy-efficient HVAC systems. 
            We help you maximize your rebates and handle all the paperwork.
          </p>
          <Link to="/wizard" className="mass-save-hero__cta">
            Calculate Your Rebates
          </Link>
        </section>

        {/* Overview */}
        <section className="mass-save-section">
          <h2>What is Mass Save?</h2>
          <p className="mass-save-section__intro">{massSaveInfo.description}</p>
          <div className="mass-save-section__grid">
            <div className="mass-save-card">
              <h3>Eligibility</h3>
              <ul>
                {massSaveInfo.eligibility.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="mass-save-card">
              <h3>0% HEAT Loan</h3>
              <p>{massSaveInfo.heatLoan.description}</p>
              <div className="mass-save-card__detail">
                <span>Term:</span>
                <span>{massSaveInfo.heatLoan.term}</span>
              </div>
              <div className="mass-save-card__detail">
                <span>Interest Rate:</span>
                <span>{massSaveInfo.heatLoan.rate}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Rebate Amounts */}
        <section className="mass-save-section">
          <h2>Current Rebate Amounts</h2>
          <div className="rebate-table">
            <div className="rebate-table__header">
              <span>System Type</span>
              <span>Standard</span>
              <span>High Efficiency</span>
              <span>Ultra-High Efficiency</span>
            </div>
            <div className="rebate-table__row">
              <span>Heat Pump</span>
              <span>$1,250</span>
              <span>$2,500</span>
              <span>$4,000</span>
            </div>
            <div className="rebate-table__row">
              <span>Air Conditioner</span>
              <span>$500</span>
              <span>$1,000</span>
              <span>$1,500</span>
            </div>
          </div>
        </section>

        {/* Fuel Switching */}
        <section className="mass-save-section">
          <h2>Fuel Switching Bonus</h2>
          <p className="mass-save-section__intro">
            Converting from fossil fuels to an efficient heat pump? You may qualify for additional rebates:
          </p>
          <div className="fuel-switch-grid">
            <div className="fuel-switch-card">
              <div className="fuel-switch-card__icon">🛢️</div>
              <h4>Oil</h4>
              <span className="fuel-switch-card__amount">+$2,000</span>
            </div>
            <div className="fuel-switch-card">
              <div className="fuel-switch-card__icon">⛽</div>
              <h4>Propane</h4>
              <span className="fuel-switch-card__amount">+$1,500</span>
            </div>
            <div className="fuel-switch-card">
              <div className="fuel-switch-card__icon">🔥</div>
              <h4>Natural Gas</h4>
              <span className="fuel-switch-card__amount">+$1,000</span>
            </div>
          </div>
        </section>

        {/* Federal Tax Credit */}
        <section className="mass-save-section">
          <h2>Federal Tax Credit</h2>
          <div className="federal-credit">
            <div className="federal-credit__highlight">
              <span className="federal-credit__percentage">30%</span>
              <span className="federal-credit__text">of installation cost</span>
            </div>
            <div className="federal-credit__details">
              <p>
                The federal government offers a tax credit of 30% of the cost of qualifying 
                heat pump installations, up to a maximum of <strong>$2,000 per year</strong>.
              </p>
              <p>
                This credit can be combined with Mass Save rebates for maximum savings.
              </p>
            </div>
          </div>
        </section>

        {/* Income Qualified */}
        <section className="mass-save-section">
          <h2>Income-Qualified Enhanced Rebates</h2>
          <p className="mass-save-section__intro">{massSaveInfo.incomeQualified.description}</p>
          <div className="income-table">
            <div className="income-table__header">
              <span>Household Size</span>
              <span>Maximum Income</span>
            </div>
            <div className="income-table__row">
              <span>1 person</span>
              <span>${massSaveInfo.incomeQualified.maxIncome.household1.toLocaleString()}</span>
            </div>
            <div className="income-table__row">
              <span>2 people</span>
              <span>${massSaveInfo.incomeQualified.maxIncome.household2.toLocaleString()}</span>
            </div>
            <div className="income-table__row">
              <span>3 people</span>
              <span>${massSaveInfo.incomeQualified.maxIncome.household3.toLocaleString()}</span>
            </div>
            <div className="income-table__row">
              <span>4 people</span>
              <span>${massSaveInfo.incomeQualified.maxIncome.household4.toLocaleString()}</span>
            </div>
          </div>
        </section>

        {/* How We Help */}
        <section className="mass-save-section">
          <h2>How We Help</h2>
          <div className="help-grid">
            <div className="help-item">
              <div className="help-item__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <h4>Paperwork Handled</h4>
              <p>We complete and submit all rebate applications on your behalf.</p>
            </div>
            <div className="help-item">
              <div className="help-item__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h4>Fast Processing</h4>
              <p>Our experience means faster approval and rebate delivery.</p>
            </div>
            <div className="help-item">
              <div className="help-item__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h4>Guaranteed Compliance</h4>
              <p>We ensure all installations meet Mass Save requirements.</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mass-save-cta">
          <h2>See How Much You Can Save</h2>
          <p>Use our wizard to get a personalized estimate with all applicable rebates calculated.</p>
          <Link to="/wizard" className="mass-save-cta__btn">
            Start Your Project
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </section>
      </div>
    </div>
  );
};

export default MassSaveInfoPage;

