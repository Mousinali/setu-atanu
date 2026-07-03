
import React from 'react';

interface PlaceholderPageProps {
  pageName: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ pageName }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] bg-softCream border-2 border-dashed border-lightRose rounded-xl text-center p-8">
      <div className="bg-vibrantPink/10 text-vibrantPink p-4 rounded-full mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-charcoal mb-2">Coming Soon!</h2>
      <p className="text-lg text-mediumGray max-w-md">
        The management interface for <strong className="text-charcoal">{pageName}</strong> is currently under construction.
      </p>
      <p className="text-mediumGray mt-2 max-w-md">
        This section will soon house all the tools and analytics you need for this channel. Please check back later!
      </p>
    </div>
  );
};

export default PlaceholderPage;
