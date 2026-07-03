
import React from 'react';
import EmailCampaignListPage from './email/EmailCampaignListPage';
import CreateEmailCampaign from './CreateEmailCampaign';
import EmailTemplatesPage from './email/EmailTemplatesPage';
import EmailAuthenticationPage from './email/EmailAuthenticationPage';
import EmailAnalyticsPage from './email/EmailAnalyticsPage';
import PlaceholderPage from './PlaceholderPage';

interface EmailPageProps {
    activeSubLink?: string;
    setActiveLink?: (link: string) => void;
}

const EmailPage: React.FC<EmailPageProps> = ({ activeSubLink, setActiveLink }) => {
    // Default to Campaign List if no sublink or exact match
    const page = activeSubLink?.split(':')[1]?.trim() || 'Campaign List';

    const handleCreateCampaign = (campaignData: any) => {
        // Logic to save campaign would go here or in a context
        console.log("Creating campaign:", campaignData);
        if (setActiveLink) setActiveLink('Email Services:Campaign List');
    };

    switch(page) {
        case 'Create Campaign':
            return <CreateEmailCampaign onClose={() => setActiveLink && setActiveLink('Email Services:Campaign List')} onSubmit={handleCreateCampaign} />;
        case 'Campaign List':
            return <EmailCampaignListPage onCreateCampaign={() => setActiveLink && setActiveLink('Email Services:Create Campaign')} />;
        case 'Email Templates':
            return <EmailTemplatesPage />;
        case 'Email Authentication (DKIM/SPF)':
            return <EmailAuthenticationPage />;
        case 'Analytics & Reports':
            return <EmailAnalyticsPage />;
        default:
            return <EmailCampaignListPage onCreateCampaign={() => setActiveLink && setActiveLink('Email Services:Create Campaign')} />;
    }
};

export default EmailPage;
