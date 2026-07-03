
import React from 'react';
import VoiceCampaignList from './voice/VoiceCampaignList';
import CreateVoiceCampaign from './voice/CreateVoiceCampaign';
import VoiceAnalyticsPage from './voice/VoiceAnalyticsPage';
import PlaceholderPage from './PlaceholderPage';

interface VoiceObdPageProps {
    activeSubLink: string;
    setActiveLink: (link: string) => void;
}

const VoiceObdPage: React.FC<VoiceObdPageProps> = ({ activeSubLink, setActiveLink }) => {
    const page = activeSubLink.split(':')[1]?.trim();

    switch(page) {
        case 'Create Campaign':
            return <CreateVoiceCampaign onClose={() => setActiveLink('Voice Call / OBD:Campaign List')} />;
        case 'Campaign List':
            return <VoiceCampaignList onCreateCampaign={() => setActiveLink('Voice Call / OBD:Create Campaign')} />;
        case 'Analytics & Reports':
            return <VoiceAnalyticsPage />;
        case 'Call Scripts':
            return <PlaceholderPage pageName="Voice Call Scripts & Audio Library" />;
        default:
            return <VoiceCampaignList onCreateCampaign={() => setActiveLink('Voice Call / OBD:Create Campaign')} />;
    }
};

export default VoiceObdPage;
