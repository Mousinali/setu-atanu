
import React from 'react';
import TemplatesPage from './whatsapp/TemplatesPage';
import ComplianceGuide from './whatsapp/ComplianceGuide';
import { TemplateDraft } from '../App';
import WhatsAppCampaignListPage from './whatsapp/WhatsAppCampaignListPage';
import CreateWhatsAppCampaign from './whatsapp/CreateWhatsAppCampaign';
import WhatsAppAgentPage from './WhatsAppAgentPage';
import BspOnboardingPage from './whatsapp/BspOnboardingPage';
import WhatsAppAnalyticsPage from './whatsapp/WhatsAppAnalyticsPage';

interface WhatsAppPageProps {
    activeSubLink: string;
    draft: TemplateDraft | null;
    onDraftConsumed: () => void;
    setActiveLink: (link: string) => void;
}

const WhatsAppPage: React.FC<WhatsAppPageProps> = ({ activeSubLink, draft, onDraftConsumed, setActiveLink }) => {
    const parts = activeSubLink.split(':');
    const page = parts.length > 1 ? parts[1].trim() : 'Campaign List'; // Default to Campaign List
    const subPage = parts.length > 2 ? parts[2].trim() : '';

    if (page.startsWith('Templates & Approvals')) {
        if (subPage === 'WhatsApp Compliance Guide') {
            return <ComplianceGuide />;
        }
        return <TemplatesPage activeSubPage={subPage} draft={draft} onDraftConsumed={onDraftConsumed} />;
    }

    // Render other pages or a placeholder
    switch(page) {
        case 'Create Campaign':
            return <CreateWhatsAppCampaign onClose={() => setActiveLink('Business WhatsApp:Campaign List')} />;
        case 'Campaign List':
            return <WhatsAppCampaignListPage onCreateCampaign={() => setActiveLink('Business WhatsApp:Create Campaign')} />;
        case 'WhatsApp Agent Management':
            return <WhatsAppAgentPage />;
        case 'BSP Onboarding':
            return <BspOnboardingPage />;
        case 'Analytics & Reports':
            return <WhatsAppAnalyticsPage />;
        default:
            // Fallback for the main "Business WhatsApp" link if no sub-link is active
            return <WhatsAppCampaignListPage onCreateCampaign={() => setActiveLink('Business WhatsApp:Create Campaign')} />;
    }
};

export default WhatsAppPage;