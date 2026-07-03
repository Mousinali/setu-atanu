

import React from 'react';
import { Stat } from '../types';

interface StatCardProps {
  stat: Stat;
  isCustomizeMode?: boolean;
  onRemove?: () => void;
}

const StatCard: React.FC<StatCardProps> = ({ stat, isCustomizeMode = false, onRemove }) => {
  const isIncrease = stat.changeType === 'increase';
  const changeColor = isIncrease ? 'text-freshGreen' : 'text-softRed';

  return (
    <div className="relative bg-offWhite p-6 rounded-xl border border-softPinkBorder hover:border-lightRose transition-all duration-300 shadow-subtle hover:shadow-medium">
      {isCustomizeMode && (
        <button 
          onClick={onRemove}
          className="absolute top-2 right-2 p-1 bg-veryLightPink/50 hover:bg-softRed/20 rounded-full text-mediumGray hover:text-softRed transition-colors z-10"
          aria-label={`Remove ${stat.title} widget`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
      <div className="flex items-center gap-3 mb-2">
        {stat.icon && <div className="text-vibrantPink bg-palePink p-2 rounded-lg">{React.cloneElement(stat.icon, { className: 'h-5 w-5'})}</div>}
        <p className="text-sm font-medium text-mediumGray">{stat.title}</p>
      </div>
      <div className="flex items-end justify-between">
        <p className="text-3xl font-bold text-charcoal">{stat.value}</p>
        <div className={`flex items-center text-sm font-semibold ${changeColor}`}>
          {isIncrease ? (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          )}
          <span>{stat.change}</span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;