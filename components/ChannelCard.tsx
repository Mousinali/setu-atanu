
import React from 'react';
import { Channel } from '../types';

interface ChannelCardProps {
  name: Channel;
  icon: React.ReactNode;
  description: string;
  onManage: () => void;
}

const ChannelCard: React.FC<ChannelCardProps> = ({ name, icon, description, onManage }) => {
  return (
    <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder flex flex-col items-start gap-4 hover:shadow-medium transition-all duration-300 group">
      <div className="flex items-center gap-4">
        <div className="bg-palePink p-3 rounded-lg text-vibrantPink transition-colors duration-300 group-hover:bg-vibrantPink group-hover:text-offWhite">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-charcoal">{name}</h3>
          <p className="text-sm text-mediumGray">{description}</p>
        </div>
      </div>
      <button 
        onClick={onManage}
        className="mt-auto ml-auto bg-offWhite text-vibrantPink font-semibold py-2 px-4 rounded-lg transition-all duration-300 text-sm border border-lightRose group-hover:bg-lightRose group-hover:text-darkMagenta group-hover:border-vibrantPink">
        Manage
      </button>
    </div>
  );
};

export default ChannelCard;
