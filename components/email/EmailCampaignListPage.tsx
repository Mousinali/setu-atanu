
import React, { useState } from 'react';
import StatCard from '../StatCard';
import { EmailCampaign, EmailCampaignStatus } from '../../types';

interface EmailCampaignListPageProps {
    onCreateCampaign: () => void;
}

const initialEmailCampaigns: EmailCampaign[] = [
    { id: '1', name: 'Newsletter Jan 2025', status: EmailCampaignStatus.Sent, sent: 5000, opens: '28%', clicks: '4.5%', createdDate: '2024-01-15' },
    { id: '2', name: 'Product Launch Email', status: EmailCampaignStatus.Scheduled, sent: 0, opens: '-', clicks: '-', createdDate: '2024-02-01' },
    { id: '3', name: 'Re-engagement Campaign', status: EmailCampaignStatus.Draft, sent: 0, opens: '-', clicks: '-', createdDate: '2024-02-10' },
    { id: '4', name: 'Holiday Sale Blast', status: EmailCampaignStatus.Sent, sent: 12500, opens: '35%', clicks: '8.2%', createdDate: '2023-12-20' },
    { id: '5', name: 'Weekly Update', status: EmailCampaignStatus.Sending, sent: 7500, opens: '15% (live)', clicks: '2.1% (live)', createdDate: '2024-02-12' },
];

const emailStats = [
    { title: 'Total Emails Sent (YTD)', value: '1.4M', change: '+15.2%', changeType: 'increase' as const },
    { title: 'Average Open Rate', value: '31.2%', change: '-0.5%', changeType: 'decrease' as const },
    { title: 'Average Click Rate', value: '5.8%', change: '+1.1%', changeType: 'increase' as const },
    { title: 'Unsubscribe Rate', value: '0.9%', change: '+0.1%', changeType: 'decrease' as const },
];

const StatusBadge: React.FC<{ status: EmailCampaignStatus }> = ({ status }) => {
    const baseClasses = "px-2.5 py-1 text-xs font-semibold rounded-full border";
    const statusClasses: Record<EmailCampaignStatus, string> = {
        [EmailCampaignStatus.Sent]: "bg-veryLightGreen text-freshGreen border-freshGreen/50",
        [EmailCampaignStatus.Scheduled]: "bg-veryLightBlue text-softBlue border-softBlue/50",
        [EmailCampaignStatus.Draft]: "bg-veryLightPink text-mediumGray border-lightGray/50",
        [EmailCampaignStatus.Sending]: "bg-veryLightAmber text-warmAmber border-warmAmber/50 animate-pulse",
        [EmailCampaignStatus.Failed]: "bg-veryLightRed text-softRed border-softRed/50",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};

const EmailCampaignListPage: React.FC<EmailCampaignListPageProps> = ({ onCreateCampaign }) => {
    const [campaigns] = useState<EmailCampaign[]>(initialEmailCampaigns);

    return (
        <div className="space-y-8 animate-fade-in">
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {emailStats.map(stat => (
                    <StatCard key={stat.title} stat={stat} />
                ))}
            </section>

            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                    <div>
                        <h3 className="text-lg font-semibold text-charcoal">Email Campaigns</h3>
                        <p className="text-sm text-mediumGray mt-1">Manage, track, and create new email campaigns.</p>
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
                                <th scope="col" className="px-6 py-3">Sent</th>
                                <th scope="col" className="px-6 py-3">Open Rate</th>
                                <th scope="col" className="px-6 py-3">Click Rate</th>
                                <th scope="col" className="px-6 py-3 rounded-r-lg">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {campaigns.map((campaign) => (
                                <tr key={campaign.id} className="bg-offWhite border-b border-veryLightPink last:border-b-0 hover:bg-softCream transition-colors">
                                    <th scope="row" className="px-6 py-4 font-medium text-charcoal whitespace-nowrap">{campaign.name}</th>
                                    <td className="px-6 py-4"><StatusBadge status={campaign.status} /></td>
                                    <td className="px-6 py-4">{campaign.sent > 0 ? campaign.sent.toLocaleString() : '-'}</td>
                                    <td className="px-6 py-4">{campaign.opens}</td>
                                    <td className="px-6 py-4">{campaign.clicks}</td>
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
        </div>
    );
};

export default EmailCampaignListPage;
