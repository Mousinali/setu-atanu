
import React from 'react';
import { Channel } from '../types';

interface ChannelManagementPageProps {
  channelName: Channel;
  onBack: () => void;
}

const ChannelManagementPage: React.FC<ChannelManagementPageProps> = ({ channelName, onBack }) => {
  return (
    <div>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-charcoal">Manage {channelName}</h1>
          <p className="text-mediumGray mt-1">Configure settings and view analytics for the {channelName} channel.</p>
        </div>
        <button
          onClick={onBack}
          className="bg-offWhite hover:bg-palePink text-charcoal font-semibold py-2 px-4 rounded-lg transition-colors flex items-center gap-2 border border-softPinkBorder"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Dashboard
        </button>
      </header>

      <div className="bg-offWhite p-8 rounded-xl border border-softPinkBorder text-center">
        <h2 className="text-2xl font-semibold text-charcoal mb-4">Configuration for {channelName}</h2>
        <p className="text-mediumGray">
          This is where the detailed management interface for the {channelName} channel will be.
          <br />
          You can add forms, tables, and charts here to control this specific communication channel.
        </p>
      </div>
    </div>
  );
};

export default ChannelManagementPage;
