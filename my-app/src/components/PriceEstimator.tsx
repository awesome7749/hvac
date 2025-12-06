import React, { useEffect } from 'react';
import { useWizard } from '../context/WizardContext';
import { calculatePriceRange } from '../data/pricing';
import { calculateRebates } from '../data/rebates';
import './PriceEstimator.css';

const PriceEstimator: React.FC = () => {
  const { wizardData, updatePricing } = useWizard();
  const { serviceType, homeDetails, equipment, pricing } = wizardData;

  useEffect(() => {
    if (serviceType && homeDetails.squareFootage && equipment.brandTier) {
      const basePrice = calculatePriceRange({
        serviceType,
        squareFootage: homeDetails.squareFootage,
        zones: homeDetails.zones || 1,
        brandTier: equipment.brandTier,
        efficiencyLevel: equipment.efficiencyLevel || 'standard',
      });

      const rebates = calculateRebates({
        serviceType,
        efficiencyLevel: equipment.efficiencyLevel || 'standard',
        currentFuelType: homeDetails.currentFuelType || 'electric',
        basePrice,
      });

      const finalPrice = {
        min: Math.max(0, basePrice.min - rebates.totalRebates),
        max: Math.max(0, basePrice.max - rebates.totalRebates),
      };

      updatePricing({
        basePrice,
        rebates: {
          massSave: rebates.massSave,
          federalTaxCredit: rebates.federalTaxCredit,
          fuelSwitchingBonus: rebates.fuelSwitchingBonus,
        },
        finalPrice,
      });
    }
  }, [serviceType, homeDetails, equipment, updatePricing]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const hasEstimate = pricing.basePrice.min > 0 || pricing.basePrice.max > 0;
  const totalRebates = pricing.rebates.massSave + pricing.rebates.federalTaxCredit + pricing.rebates.fuelSwitchingBonus;

  return (
    <div className="price-estimator">
      <div className="price-estimator__header">
        <svg className="price-estimator__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
        <h3 className="price-estimator__title">Price Estimate</h3>
      </div>

      {!hasEstimate ? (
        <div className="price-estimator__placeholder">
          <p>Complete the steps to see your estimated price</p>
        </div>
      ) : (
        <div className="price-estimator__content">
          <div className="price-estimator__row">
            <span className="price-estimator__label">Equipment & Installation</span>
            <span className="price-estimator__value">
              {formatPrice(pricing.basePrice.min)} - {formatPrice(pricing.basePrice.max)}
            </span>
          </div>

          {totalRebates > 0 && (
            <>
              <div className="price-estimator__divider" />
              <div className="price-estimator__rebates">
                <span className="price-estimator__rebates-title">Rebates & Credits</span>
                
                {pricing.rebates.massSave > 0 && (
                  <div className="price-estimator__rebate-row">
                    <span>Mass Save Rebate</span>
                    <span className="price-estimator__rebate-value">
                      -{formatPrice(pricing.rebates.massSave)}
                    </span>
                  </div>
                )}
                
                {pricing.rebates.fuelSwitchingBonus > 0 && (
                  <div className="price-estimator__rebate-row">
                    <span>Fuel Switching Bonus</span>
                    <span className="price-estimator__rebate-value">
                      -{formatPrice(pricing.rebates.fuelSwitchingBonus)}
                    </span>
                  </div>
                )}
                
                {pricing.rebates.federalTaxCredit > 0 && (
                  <div className="price-estimator__rebate-row">
                    <span>Federal Tax Credit</span>
                    <span className="price-estimator__rebate-value">
                      -{formatPrice(pricing.rebates.federalTaxCredit)}
                    </span>
                  </div>
                )}
              </div>
            </>
          )}

          <div className="price-estimator__divider" />
          
          <div className="price-estimator__total">
            <span className="price-estimator__total-label">Estimated Total</span>
            <span className="price-estimator__total-value">
              {formatPrice(pricing.finalPrice.min)} - {formatPrice(pricing.finalPrice.max)}
            </span>
          </div>

          {totalRebates > 0 && (
            <div className="price-estimator__savings">
              You save up to {formatPrice(totalRebates)} in rebates!
            </div>
          )}
        </div>
      )}

      <div className="price-estimator__privacy">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        <span>Your info stays private until you decide to proceed</span>
      </div>
    </div>
  );
};

export default PriceEstimator;

