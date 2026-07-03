
import React from 'react';
import PlaceholderPage from './PlaceholderPage';
import TemplatesPage from './rcs/TemplatesPage';
import ComplianceGuide from './rcs/ComplianceGuide';
import { TemplateDraft } from '../App';
import RcsCampaignListPage from './rcs/RcsCampaignListPage';
import CreateRcsCampaign from './rcs/CreateRcsCampaign';
import RbmApprovalWorkflow from './rcs/RbmApprovalWorkflow';
import RcsOperatorIntegrationPage from './rcs/RcsOperatorIntegrationPage';
import RcsAnalyticsPage from './rcs/RcsAnalyticsPage';


interface RcsPageProps {
    activeSubLink: string;
    draft: TemplateDraft | null;
    onDraftConsumed: () => void;
    setActiveLink: (link: string) => void;
}

const RcsPage: React.FC<RcsPageProps> = ({ activeSubLink, draft, onDraftConsumed, setActiveLink }) => {
    const parts = activeSubLink.split(':');
    const page = parts.length > 1 ? parts[1].trim() : 'Campaign List'; // Default to Campaign List
    const subPage = parts.length > 2 ? parts[2].trim() : '';

    if (page.startsWith('Templates & Approvals')) {
        switch(subPage) {
            case 'Google RBM Compliance Guide':
                return <ComplianceGuide />;
            case 'RBM Approval Workflow':
                return <RbmApprovalWorkflow />;
            case 'Best Practices':
                return <PlaceholderPage pageName="RCS Best Practices & Guidelines" />;
            default: // Catches main link and template type links
                return <TemplatesPage activeSubPage={subPage} draft={draft} onDraftConsumed={onDraftConsumed} setActiveLink={setActiveLink} />;
        }
    }
    
    // Render other pages or a placeholder
    switch(page) {
        case 'Create Campaign':
            return <CreateRcsCampaign onClose={() => setActiveLink('Google RCS Messaging:Campaign List')} />;
        case 'Campaign List':
            return <RcsCampaignListPage onCreateCampaign={() => setActiveLink('Google RCS Messaging:Create Campaign')} />;
        case 'Operator Integration':
            return <RcsOperatorIntegrationPage />;
        case 'Analytics & Reports':
            return <RcsAnalyticsPage />;
        default:
            return <RcsCampaignListPage onCreateCampaign={() => setActiveLink('Google RCS Messaging:Create Campaign')} />;
    }
};

export default RcsPage;
