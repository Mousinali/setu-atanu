
import React from 'react';
import { WhatsAppCampaign, WhatsAppCampaignStatus } from '../../types';

const initialWhatsAppCampaigns: WhatsAppCampaign[] = [
    { id: 'wa-1', name: 'Summer Sale Announcement', status: WhatsAppCampaignStatus.Sent, recipients: 8200, sentDate: '2024-07-10', cost: 7216, template: 'Summer Sale Promo' },
    { id: 'wa-2', name: 'Order Confirmation Series', status: WhatsAppCampaignStatus.Paused, recipients: 15000, sentDate: '-', cost: 5250, template: 'Order Confirmation' },
    { id: 'wa-3', name: 'Welcome Message Flow', status: WhatsAppCampaignStatus.Draft, recipients: 0, sentDate: '-', cost: 0, template: 'New User Welcome' },
    { id: 'wa-4', name: 'Feedback Request', status: WhatsAppCampaignStatus.Scheduled, recipients: 4500, sentDate: '2024-07-25', cost: 1575, template: 'Post Purchase Feedback' },
];

const StatusBadge: React.FC<{ status: WhatsAppCampaignStatus }> = ({ status }) => {
    const baseClasses = "px-2.5 py-1 text-xs font-semibold rounded-full border";
    const statusClasses: Record<WhatsAppCampaignStatus, string> = {
        [WhatsAppCampaignStatus.Sent]: "bg-veryLightGreen text-freshGreen border-freshGreen/50",
        [WhatsAppCampaignStatus.Scheduled]: "bg-veryLightBlue text-softBlue border-softBlue/50",
        [WhatsAppCampaignStatus.Draft]: "bg-veryLightPink text-mediumGray border-lightGray/50",
        [WhatsAppCampaignStatus.Sending]: "bg-veryLightAmber text-warmAmber border-warmAmber/50 animate-pulse",
        [WhatsAppCampaignStatus.Failed]: "bg-veryLightRed text-softRed border-softRed/50",
        [WhatsAppCampaignStatus.Paused]: "bg-veryLightAmber text-warmAmber border-warmAmber/50",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};

interface WhatsAppCampaignListPageProps {
    onCreateCampaign: () => void;
}

const WhatsAppCampaignListPage: React.FC<WhatsAppCampaignListPageProps> = ({ onCreateCampaign }) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };

    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-charcoal">WhatsApp Campaign List</h3>
                    <p className="text-sm text-mediumGray mt-1">View, track, and manage all your WhatsApp campaigns.</p>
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
                            <th scope="col" className="px-6 py-3">Template Used</th>
                            <th scope="col" className="px-6 py-3">Recipients</th>
                            <th scope="col" className="px-6 py-3">Cost</th>
                            <th scope="col" className="px-6 py-3 rounded-r-lg">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {initialWhatsAppCampaigns.map((campaign) => (
                            <tr key={campaign.id} className="bg-offWhite border-b border-veryLightPink last:border-b-0">
                                <th scope="row" className="px-6 py-4 font-medium text-charcoal whitespace-nowrap">{campaign.name}</th>
                                <td className="px-6 py-4"><StatusBadge status={campaign.status} /></td>
                                <td className="px-6 py-4">{campaign.template}</td>
                                <td className="px-6 py-4">{campaign.recipients > 0 ? campaign.recipients.toLocaleString() : '-'}</td>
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

export default WhatsAppCampaignListPage;
