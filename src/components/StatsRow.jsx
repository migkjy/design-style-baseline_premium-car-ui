import React from 'react';

const StatsRow = ({ stats = [] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-sky-blue rounded-card p-8 text-center"
        >
          <div className="text-[32px] font-bold text-primary-blue mb-2">
            {stat.number}
          </div>
          <div className="text-body text-text-body">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsRow;

