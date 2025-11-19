import React from 'react';
import Button from './Button';

const CarCard = ({ title, subtitle, price, tags = [], imageUrl, onViewDetails, onCompare }) => {
  return (
    <div className="bg-card rounded-card shadow-soft-card p-5 border border-gray-border">
      {/* Image */}
      <div className="h-[140px] bg-gray-light rounded-soft mb-4 flex items-center justify-center overflow-hidden">
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="h-full w-full object-contain" />
        ) : (
          <div className="text-text-muted text-small">Car Image</div>
        )}
      </div>

      {/* Content */}
      <div className="mb-4">
        <h4 className="text-h4 text-text-heading mb-1">{title}</h4>
        <p className="text-small text-text-muted mb-3">{subtitle}</p>
        <p className="text-h3 text-primary-blue mb-3">{price}</p>
        
        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="bg-sky-blue text-primary-blue rounded-pill px-3 py-1 text-tag uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex gap-2">
        <Button variant="primary" className="flex-1 text-sm" onClick={onViewDetails}>
          View Details
        </Button>
        <Button variant="secondary" className="flex-1 text-sm" onClick={onCompare}>
          Compare
        </Button>
      </div>
    </div>
  );
};

export default CarCard;

