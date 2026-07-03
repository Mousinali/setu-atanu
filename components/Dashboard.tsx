
import React, { useState, useEffect } from 'react';
import StatCard from './StatCard';
import ChannelCard from './ChannelCard';
import CampaignGenerator from './CampaignGenerator';
import WidgetCustomizationPanel from './WidgetCustomizationPanel';
import { Channel, CampaignIdea } from '../types';
import { MessageIcon, WhatsAppIcon, RcsIcon, VoiceIcon, EmailIcon, BotIcon, ALL_WIDGETS } from '../constants';
import { useAuth } from '../contexts/AuthContext';

const channels = [
  { name: Channel.SMS, icon: <MessageIcon />, description: 'DLT compliant bulk messaging.', target: 'Bulk SMS:Create Campaign' },
  { name: Channel.WhatsApp, icon: <WhatsAppIcon />, description: 'Multi-agent business chat.', target: 'Business WhatsApp:Create Campaign' },
  { name: Channel.RCS, icon: <RcsIcon />, description: 'Rich media messaging.', target: 'Google RCS Messaging:Create Campaign' },
  { name: Channel.Voice, icon: <VoiceIcon />, description: 'Outbound calls and IVR.', target: 'Voice Call / OBD:Create Campaign' },
  { name: Channel.Email, icon: <EmailIcon />, description: 'DKIM validated email campaigns.', target: 'Email Services:Create Campaign' },
  { name: Channel.Bot, icon: <BotIcon />, description: 'RBI compliant AI voice bots.', target: 'AI Voice Bot:Create Campaign' },
];

interface DashboardProps {
  setActiveLink: (link: string) => void;
  isCustomizeMode: boolean;
  onUseIdea: (idea: CampaignIdea, channel: Channel) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveLink, isCustomizeMode, onUseIdea }) => {
  const { currentUser } = useAuth();
  const storageKey = `commhub-widget-config-${currentUser?.id || 'guest'}`;

  const [visibleWidgetIds, setVisibleWidgetIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : ['sms-delivered', 'whatsapp-conversations', 'emails-opened', 'voice-calls-made'];
    } catch (error) {
      return ['sms-delivered', 'whatsapp-conversations', 'emails-opened', 'voice-calls-made'];
    }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(visibleWidgetIds));
  }, [visibleWidgetIds, storageKey]);

  const handleAddWidget = (id: string) => {
    if (!visibleWidgetIds.includes(id)) {
      setVisibleWidgetIds(prev => [...prev, id]);
    }
  };

  const handleRemoveWidget = (id: string) => {
    setVisibleWidgetIds(prev => prev.filter(widgetId => widgetId !== id));
  };

  const visibleWidgets = visibleWidgetIds.map(id => ALL_WIDGETS.find(w => w.id === id)).filter(Boolean);

  return (
    <div className="animate-fade-in">
      {isCustomizeMode && (
          <WidgetCustomizationPanel 
            allWidgets={ALL_WIDGETS}
            visibleWidgetIds={visibleWidgetIds}
            onAddWidget={handleAddWidget}
          />
      )}

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {visibleWidgets.map(widget => (
          widget && <StatCard 
            key={widget.id} 
            stat={widget}
            isCustomizeMode={isCustomizeMode}
            onRemove={() => handleRemoveWidget(widget.id)}
          />
        ))}
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-charcoal mb-4">Start a Campaign</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {channels.map(channel => (
            <ChannelCard 
              key={channel.name} 
              name={channel.name} 
              icon={channel.icon} 
              description={channel.description}
              onManage={() => setActiveLink(channel.target)}
            />
          ))}
        </div>
      </section>

      <section>
        <CampaignGenerator onUseIdea={onUseIdea} />
      </section>
    </div>
  );
};

export default Dashboard;
