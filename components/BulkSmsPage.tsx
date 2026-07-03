
import React, { useState } from 'react';
import CreateSmsCampaign from './CreateSmsCampaign';
import { SmsCampaign, SmsCampaignStatus, SenderId } from '../types';
import SmsAnalyticsPage from './sms/SmsAnalyticsPage';
import SmsDndCompliancePage from './sms/SmsDndCompliancePage';

// --- Campaign List Component ---
const initialSmsCampaigns: SmsCampaign[] = [
    { id: 'sms-1', name: 'Diwali Flash Sale', status: SmsCampaignStatus.Sent, recipients: 15200, sentDate: '2024-11-01', cost: 7600, senderId: 'SETUIN' },
    { id: 'sms-2', name: 'New Year Greetings', status: SmsCampaignStatus.Scheduled, recipients: 50000, sentDate: '2024-12-31', cost: 25000, senderId: 'ALERTS' },
    { id: 'sms-3', name: 'OTP Service Test', status: SmsCampaignStatus.Draft, recipients: 0, sentDate: '-', cost: 0, senderId: 'SETUIN' },
    { id: 'sms-4', name: 'Monsoon Offer', status: SmsCampaignStatus.Sent, recipients: 8500, sentDate: '2024-07-15', cost: 4250, senderId: 'OFFERS' },
    { id: 'sms-5', name: 'System Maintenance Alert', status: SmsCampaignStatus.Paused, recipients: 120000, sentDate: '-', cost: 60000, senderId: 'ALERTS' },
];

const StatusBadge: React.FC<{ status: SmsCampaignStatus }> = ({ status }) => {
    const baseClasses = "px-2.5 py-1 text-xs font-semibold rounded-full border";
    const statusClasses: Record<SmsCampaignStatus, string> = {
        [SmsCampaignStatus.Sent]: "bg-veryLightGreen text-freshGreen border-freshGreen/50",
        [SmsCampaignStatus.Scheduled]: "bg-veryLightBlue text-softBlue border-softBlue/50",
        [SmsCampaignStatus.Draft]: "bg-veryLightPink text-mediumGray border-lightGray/50",
        [SmsCampaignStatus.Sending]: "bg-veryLightAmber text-warmAmber border-warmAmber/50 animate-pulse",
        [SmsCampaignStatus.Failed]: "bg-veryLightRed text-softRed border-softRed/50",
        [SmsCampaignStatus.Paused]: "bg-veryLightAmber text-warmAmber border-warmAmber/50",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};


interface CampaignListPageProps {
    onCreateCampaign: () => void;
}

const CampaignListPage: React.FC<CampaignListPageProps> = ({ onCreateCampaign }) => {
    const [campaigns] = React.useState<SmsCampaign[]>(initialSmsCampaigns);
    
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };

    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-charcoal">SMS Campaign List</h3>
                    <p className="text-sm text-mediumGray mt-1">View, track, and manage all your SMS campaigns.</p>
                </div>
                <button 
                    onClick={onCreateCampaign}
                    className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2.5 px-5 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-subtle hover:shadow-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                    Create New Campaign
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-mediumGray">
                    <thead className="text-xs text-charcoal uppercase bg-palePink">
                        <tr>
                            <th scope="col" className="px-6 py-3 rounded-l-lg">Campaign Name</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Recipients</th>
                            <th scope="col" className="px-6 py-3">Sender ID</th>
                            <th scope="col" className="px-6 py-3">Sent Date</th>
                            <th scope="col" className="px-6 py-3">Cost</th>
                            <th scope="col" className="px-6 py-3 rounded-r-lg">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {campaigns.map((campaign) => (
                            <tr key={campaign.id} className="bg-offWhite border-b border-veryLightPink last:border-b-0">
                                <th scope="row" className="px-6 py-4 font-medium text-charcoal whitespace-nowrap">{campaign.name}</th>
                                <td className="px-6 py-4"><StatusBadge status={campaign.status} /></td>
                                <td className="px-6 py-4">{campaign.recipients > 0 ? campaign.recipients.toLocaleString() : '-'}</td>
                                <td className="px-6 py-4 font-mono">{campaign.senderId}</td>
                                <td className="px-6 py-4">{campaign.sentDate}</td>
                                <td className="px-6 py-4 font-mono">{formatCurrency(campaign.cost)}</td>
                                <td className="px-6 py-4 space-x-4">
                                    <a href="#" className="font-medium text-vibrantPink hover:underline">View</a>
                                    <a href="#" className="font-medium text-vibrantPink hover:underline">Duplicate</a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
// --- End Campaign List Component ---

// Mock data for available sender IDs. In a real app, this would come from a context or API.
// We only include 'Approved' IDs as you can't send a campaign with others.
const availableSenderIds: SenderId[] = [
    { id: 'SETUIN', status: 'Approved', registrationDate: '2023-10-26', dltEntityId: '1', headerType: 'Promotional' },
    { id: 'ALERTS', status: 'Approved', registrationDate: '2023-09-15', dltEntityId: '1', headerType: 'Transactional' },
    { id: 'DUMMY', status: 'Approved', registrationDate: '2024-01-01', dltEntityId: '1', headerType: 'Promotional' },
];

interface BulkSmsPageProps {
    activeSubLink: string;
    setActiveLink: (link: string) => void;
}

const BulkSmsPage: React.FC<BulkSmsPageProps> = ({ activeSubLink, setActiveLink }) => {
    const page = activeSubLink.split(':')[1]?.trim();

    switch(page) {
        case 'Create Campaign':
            return <CreateSmsCampaign onClose={() => setActiveLink('Bulk SMS:Campaign List')} senderIds={availableSenderIds} />;
        case 'Campaign List':
             return <CampaignListPage onCreateCampaign={() => setActiveLink('Bulk SMS:Create Campaign')} />;
        case 'Analytics & Reports':
             return <SmsAnalyticsPage />;
        case 'DND/NDNC Compliance':
             return <SmsDndCompliancePage />;
        default:
            return <CampaignListPage onCreateCampaign={() => setActiveLink('Bulk SMS:Create Campaign')} />;
    }
};

export default BulkSmsPage;
