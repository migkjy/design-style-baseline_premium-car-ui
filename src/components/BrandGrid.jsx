import React from 'react';

const BrandGrid = ({ brands = [] }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
      {brands.map((brand, index) => (
        <div
          key={index}
          className="bg-card rounded-soft shadow-soft-card p-4 flex flex-col items-center justify-center hover:shadow-strong-card transition-shadow"
        >
          <div className="h-[120px] w-full bg-gray-light rounded-soft mb-3 flex items-center justify-center">
            {brand.imageUrl ? (
              <img src={brand.imageUrl} alt={brand.name} className="h-full w-full object-contain" />
            ) : (
              <div className="text-text-muted text-small">{brand.name}</div>
            )}
          </div>
          <h4 className="text-h4 text-text-heading text-center">{brand.name}</h4>
        </div>
      ))}
    </div>
  );
};

export default BrandGrid;

