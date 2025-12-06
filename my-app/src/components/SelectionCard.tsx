import React from 'react';
import './SelectionCard.css';

interface SelectionCardProps {
  id: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  badge?: string;
  highlights?: string[];
  onClick: (id: string) => void;
}

const SelectionCard: React.FC<SelectionCardProps> = ({
  id,
  title,
  description,
  icon,
  selected = false,
  disabled = false,
  badge,
  highlights,
  onClick,
}) => {
  const handleClick = () => {
    if (!disabled) {
      onClick(id);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className={`selection-card ${selected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-pressed={selected}
      aria-disabled={disabled}
    >
      {badge && <span className="selection-card__badge">{badge}</span>}
      
      <div className="selection-card__header">
        {icon && <div className="selection-card__icon">{icon}</div>}
        <h4 className="selection-card__title">{title}</h4>
      </div>
      
      {description && (
        <p className="selection-card__description">{description}</p>
      )}
      
      {highlights && highlights.length > 0 && (
        <ul className="selection-card__highlights">
          {highlights.map((highlight, index) => (
            <li key={index}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {highlight}
            </li>
          ))}
        </ul>
      )}
      
      <div className="selection-card__indicator">
        {selected ? (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10" />
          </svg>
        )}
      </div>
    </div>
  );
};

export default SelectionCard;

