
import React, { useState, useMemo } from 'react';
import { TemplateDraft } from '../../App';
import { Template, WhatsAppTemplateCategory, WhatsAppQualityRating, Channel } from '../../types';
import CreateWhatsAppTemplateWizard from './template-management/CreateWhatsAppTemplateWizard';

interface TemplatesPageProps {
    activeSubPage: string;
    draft: TemplateDraft | null;
    onDraftConsumed: () => void;
}

// Extended Mock Data
const mockTemplates: Template[] = [
    { id: '1', name: 'order_confirmation_v1', category: 'UTILITY', status: 'APPROVED', channel: Channel.WhatsApp, language: 'en_US', qualityRating: 'GREEN', createdDate: '2025-10-10' } as Template,
    { id: '2', name: 'summer_sale_promo', category: 'MARKETING', status: 'APPROVED', channel: Channel.WhatsApp, language: 'en', qualityRating: 'YELLOW', createdDate: '2025-10-12' } as Template,
    { id: '3', name: 'support_response_auto', category: 'UTILITY', status: 'APPROVED', channel: Channel.WhatsApp, language: 'en', qualityRating: 'GREEN', createdDate: '2025-09-20' } as Template,
    { id: '4', name: 'diwali_fest_offer', category: 'MARKETING', status: 'PENDING', channel: Channel.WhatsApp, language: 'hi', qualityRating: 'UNKNOWN', createdDate: '2025-10-26' } as Template,
    { id: '5', name: 'black_friday_sale', category: 'MARKETING', status: 'REJECTED', channel: Channel.WhatsApp, language: 'en', qualityRating: 'UNKNOWN', createdDate: '2025-10-25', rejectionReason: 'Promotional content in Utility category' } as Template,
    { id: '6', name: 'login_otp', category: 'AUTHENTICATION', status: 'APPROVED', channel: Channel.WhatsApp, language: 'en', qualityRating: 'GREEN', createdDate: '2025-08-15' } as Template,
    { id: '7', name: 'account_alert_urgent', category: 'UTILITY', status: 'PAUSED', channel: Channel.WhatsApp, language: 'en', qualityRating: 'RED', createdDate: '2025-09-01' } as Template,
];

const TABS: (WhatsAppTemplateCategory | 'All')[] = ['All', 'MARKETING', 'UTILITY', 'AUTHENTICATION'];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const statusUpper = status.toUpperCase();
    const baseClasses = "px-2.5 py-0.5 text-xs font-bold rounded-full border uppercase";
    const statusClasses: Record<string, string> = {
        APPROVED: "bg-veryLightGreen text-freshGreen border-freshGreen/30",
        PENDING: "bg-veryLightAmber text-warmAmber border-warmAmber/30",
        REJECTED: "bg-veryLightRed text-softRed border-softRed/30",
        DRAFT: "bg-gray-100 text-mediumGray border-gray-300",
        PAUSED: "bg-orange-100 text-orange-600 border-orange-200",
        DISABLED: "bg-red-100 text-red-800 border-red-200",
        FLAGGED: "bg-yellow-100 text-yellow-700 border-yellow-300",
    };
    return <span className={`${baseClasses} ${statusClasses[statusUpper] || 'bg-gray-100 text-gray-600'}`}>{status}</span>;
};

const QualityBadge: React.FC<{ rating?: WhatsAppQualityRating }> = ({ rating }) => {
    if (!rating || rating === 'UNKNOWN') return <span className="text-xs text-gray-400" title="Pending">-</span>;
    
    const icons: Record<WhatsAppQualityRating, string> = {
        GREEN: '🟢 High',
        YELLOW: '🟡 Medium',
        RED: '🔴 Low',
        UNKNOWN: '-'
    };
    
    const colors: Record<WhatsAppQualityRating, string> = {
        GREEN: 'text-freshGreen bg-green-50 border-green-100',
        YELLOW: 'text-warmAmber bg-amber-50 border-amber-100',
        RED: 'text-softRed bg-red-50 border-red-100',
        UNKNOWN: 'text-gray-400'
    };

    return (
        <span className={`px-2 py-1 rounded-md border text-xs font-medium ${colors[rating]}`}>
            {icons[rating]}
        </span>
    );
};

const TemplatesPage: React.FC<TemplatesPageProps> = ({ activeSubPage, draft, onDraftConsumed }) => {
    const [view, setView] = useState<'list' | 'create'>('list');
    const [templates, setTemplates] = useState<Template[]>(mockTemplates);
    const [activeTab, setActiveTab] = useState<WhatsAppTemplateCategory | 'All'>('All');
    const [searchTerm, setSearchTerm] = useState('');

    const handleCreateSuccess = (newTemplate: Template) => {
        setTemplates(prev => [newTemplate, ...prev]);
        setView('list');
        if (draft) onDraftConsumed();
    };

    const filteredTemplates = useMemo(() => {
        return templates.filter(t => {
            const matchesCategory = activeTab === 'All' || t.category === activeTab;
            const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [templates, activeTab, searchTerm]);

    if (view === 'create') {
        return <CreateWhatsAppTemplateWizard onBack={() => setView('list')} onSuccess={handleCreateSuccess} />;
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">WhatsApp Templates</h2>
                    <p className="text-mediumGray text-sm mt-1">Create and manage DLT & Meta approved message templates.</p>
                </div>
                <button 
                    onClick={() => setView('create')} 
                    className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2.5 px-5 rounded-lg text-sm shadow-subtle hover:shadow-medium flex items-center gap-2 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                    Create New Template
                </button>
            </div>

            <div className="bg-offWhite rounded-xl border border-softPinkBorder shadow-subtle overflow-hidden">
                {/* Filters */}
                <div className="p-4 border-b border-softPinkBorder bg-softCream flex flex-col md:flex-row justify-between items-center gap-4">
                    <nav className="flex space-x-1 bg-offWhite p-1 rounded-lg border border-softPinkBorder">
                        {TABS.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab as any)}
                                className={`px-4 py-1.5 text-xs font-bold rounded-md transition-colors ${
                                    activeTab === tab 
                                    ? 'bg-vibrantPink text-offWhite shadow-sm' 
                                    : 'text-mediumGray hover:bg-palePink hover:text-charcoal'
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                    <div className="relative w-full md:w-64">
                        <input 
                            type="text" 
                            placeholder="Search templates..." 
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-offWhite border border-softPinkBorder rounded-lg text-sm focus:outline-none focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink"
                        />
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3 top-2.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-palePink text-charcoal text-xs uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-4">Template Name</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Language</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Quality</th>
                                <th className="px-6 py-4">Last Modified</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-veryLightPink">
                            {filteredTemplates.map(t => (
                                <tr key={t.id} className="hover:bg-softCream transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-charcoal">{t.name}</div>
                                        <div className="text-[10px] text-gray-400 font-mono">{t.id}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                            {t.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="uppercase text-xs font-semibold text-gray-600 bg-gray-50 px-2 py-1 rounded border border-gray-200">
                                            {t.language || 'en'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <StatusBadge status={t.status} />
                                        {t.status === 'REJECTED' && t.rejectionReason && (
                                            <div className="text-[10px] text-red-500 mt-1 max-w-[150px] truncate" title={t.rejectionReason}>
                                                {t.rejectionReason}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <QualityBadge rating={t.qualityRating} />
                                    </td>
                                    <td className="px-6 py-4 text-mediumGray text-xs">
                                        {t.createdDate}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-1.5 text-gray-400 hover:text-vibrantPink hover:bg-palePink rounded transition-colors" title="Analytics">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                                            </button>
                                            <button className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded transition-colors" title="Edit / View">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>
                                            </button>
                                            <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors" title="Delete">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredTemplates.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-mediumGray">
                                        <p className="mb-2">No templates found.</p>
                                        <p className="text-xs text-gray-400">Try adjusting your search or filters.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TemplatesPage;
