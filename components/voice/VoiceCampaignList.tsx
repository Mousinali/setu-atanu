
import React from 'react';

// --- Mock Data ---
const initialVoiceCampaigns = [
    { id: 'v-1', name: 'Payment Reminder - Due Today', type: 'Transactional', status: 'Completed', recipients: 1250, completed: 1100, failed: 150, cost: 880, date: '2024-07-20' },
    { id: 'v-2', name: 'Diwali Sale Announcement', type: 'Promotional', status: 'Scheduled', recipients: 50000, completed: 0, failed: 0, cost: 35000, date: '2024-10-25' },
    { id: 'v-3', name: 'Service Feedback Survey', type: 'IVR Survey', status: 'Running', recipients: 5000, completed: 2300, failed: 50, cost: 4000, date: '2024-07-22' },
    { id: 'v-4', name: 'Appointment Confirmations', type: 'Transactional', status: 'Draft', recipients: 0, completed: 0, failed: 0, cost: 0, date: '-' },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const baseClasses = "px-2.5 py-1 text-xs font-bold rounded-full border";
    const statusClasses: Record<string, string> = {
        Completed: "bg-veryLightGreen text-green-800 border-freshGreen/50",
        Scheduled: "bg-veryLightBlue text-blue-800 border-softBlue/50",
        Running: "bg-veryLightAmber text-amber-800 border-warmAmber/50 animate-pulse",
        Draft: "bg-gray-100 text-gray-700 border-gray-300",
        Failed: "bg-veryLightRed text-red-800 border-softRed/50",
    };
    return <span className={`${baseClasses} ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`}>{status}</span>;
};

interface VoiceCampaignListProps {
    onCreateCampaign: () => void;
}

const VoiceCampaignList: React.FC<VoiceCampaignListProps> = ({ onCreateCampaign }) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };

    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                <div>
                    <h3 className="text-lg font-bold text-charcoal">Voice Call / OBD Campaigns</h3>
                    <p className="text-sm text-gray-600 mt-1">Manage outbound voice broadcasts and IVR campaigns.</p>
                </div>
                <button 
                    onClick={onCreateCampaign}
                    className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2.5 px-5 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-subtle hover:shadow-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                    Create Voice Campaign
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-700">
                    <thead className="text-xs text-charcoal uppercase bg-palePink font-bold">
                        <tr>
                            <th className="px-6 py-3 rounded-l-lg">Campaign Name</th>
                            <th className="px-6 py-3">Type</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Recipients</th>
                            <th className="px-6 py-3 text-right">Success</th>
                            <th className="px-6 py-3 text-right">Cost</th>
                            <th className="px-6 py-3 rounded-r-lg text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {initialVoiceCampaigns.map((campaign) => (
                            <tr key={campaign.id} className="bg-offWhite border-b border-veryLightPink last:border-b-0 hover:bg-softCream transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-charcoal">{campaign.name}</div>
                                    <div className="text-xs text-gray-500 font-medium">{campaign.date}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-2 py-1 rounded border border-gray-200">{campaign.type}</span>
                                </td>
                                <td className="px-6 py-4"><StatusBadge status={campaign.status} /></td>
                                <td className="px-6 py-4 text-right font-mono font-medium">{campaign.recipients.toLocaleString()}</td>
                                <td className="px-6 py-4 text-right font-mono font-bold text-freshGreen">
                                    {campaign.recipients > 0 ? Math.round((campaign.completed / campaign.recipients) * 100) + '%' : '-'}
                                </td>
                                <td className="px-6 py-4 text-right font-mono font-medium">{formatCurrency(campaign.cost)}</td>
                                <td className="px-6 py-4 text-center space-x-3">
                                    <button className="text-vibrantPink hover:text-darkMagenta hover:underline font-bold">Analytics</button>
                                    <button className="text-gray-600 hover:text-charcoal hover:underline font-medium">Duplicate</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default VoiceCampaignList;
