
import React, { useState, useEffect, useMemo } from 'react';
import { TemplateDraft } from '../../App';
import { Template, RcsTemplateType, Channel } from '../../types';
import CreateRichMediaTemplate from './CreateRichMediaTemplate';
import CreateCarouselTemplate from './CreateCarouselTemplate';
import CreateActionCardsTemplate from './CreateActionCardsTemplate';


interface TemplatesPageProps {
    activeSubPage: string;
    draft: TemplateDraft | null;
    onDraftConsumed: () => void;
    setActiveLink: (link: string) => void;
}

type View = 'dashboard' | 'create-rich-media' | 'create-carousel' | 'create-action-cards';

// FIX: Added missing 'content' property to each mock template to match the 'Template' type.
const mockTemplates: (Template & { approvalDate?: string })[] = [
    { id: '1', name: 'Product Showcase', type: 'Rich Media', status: 'Approved', channel: Channel.RCS, content: 'A rich media card showing off our latest product.', createdDate: '2025-10-15', approvalDate: 'Oct 15' },
    { id: '2', name: 'Weekly Deal Box', type: 'Carousel', status: 'Approved', channel: Channel.RCS, content: 'A carousel of our weekly deals.', createdDate: '2025-10-10', approvalDate: 'Oct 10' },
    { id: '3', name: 'Book Appointment', type: 'Action Cards', status: 'Approved', channel: Channel.RCS, content: 'Action cards to help you book an appointment.', createdDate: '2025-10-05', approvalDate: 'Oct 05' },
    { id: '4', name: 'New Collection', type: 'Rich Media', status: 'Pending', channel: Channel.RCS, content: 'Explore our new clothing collection.', createdDate: '2025-10-16' },
    { id: '5', name: 'Flash Sale', type: 'Carousel', status: 'Rejected', channel: Channel.RCS, content: 'Don\'t miss our flash sale!', createdDate: '2025-10-12' },
    { id: '6', name: 'Test Template', type: 'Rich Media', status: 'Draft', channel: Channel.RCS, content: 'This is a test template content.', createdDate: '2025-10-18' },
];

const StatusBadge: React.FC<{ status: Template['status'] }> = ({ status }) => {
    const baseClasses = "px-2.5 py-1 text-xs font-semibold rounded-full border";
    const statusClasses: Record<string, string> = {
        Approved: "bg-veryLightGreen text-freshGreen border-freshGreen/50",
        Pending: "bg-veryLightAmber text-warmAmber border-warmAmber/50",
        Rejected: "bg-veryLightRed text-softRed border-softRed/50",
        Draft: "bg-veryLightPink text-mediumGray border-lightGray/50",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};

const TemplatesPage: React.FC<TemplatesPageProps> = ({ activeSubPage, draft, onDraftConsumed }) => {
    const [view, setView] = useState<View>('dashboard');
    const [filterType, setFilterType] = useState<RcsTemplateType | 'All'>('All');
    const [filterStatus, setFilterStatus] = useState<Template['status'] | 'All'>('All');
    const [searchTerm, setSearchTerm] = useState('');

    const stats = useMemo(() => {
        const total = mockTemplates.length;
        const approved = mockTemplates.filter(t => t.status === 'Approved').length;
        const pending = mockTemplates.filter(t => t.status === 'Pending').length;
        const rejected = mockTemplates.filter(t => t.status === 'Rejected').length;
        const draft = mockTemplates.filter(t => t.status === 'Draft').length;
        return { total, approved, pending, rejected, draft };
    }, [mockTemplates]);
    
    const filteredTemplates = useMemo(() => {
        return mockTemplates
            .filter(t => filterType === 'All' || t.type === filterType)
            .filter(t => filterStatus === 'All' || t.status === filterStatus)
            .filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [filterType, filterStatus, searchTerm]);
    
    useEffect(() => {
        if (activeSubPage.includes('Rich Media')) setFilterType('Rich Media');
        else if (activeSubPage.includes('Carousel')) setFilterType('Carousel');
        else if (activeSubPage.includes('Action Cards')) setFilterType('Action Cards');
        else setFilterType('All');
    }, [activeSubPage]);
    
    if (view === 'create-rich-media') return <CreateRichMediaTemplate onBack={() => setView('dashboard')} />;
    if (view === 'create-carousel') return <CreateCarouselTemplate onBack={() => setView('dashboard')} />;
    if (view === 'create-action-cards') return <CreateActionCardsTemplate onBack={() => setView('dashboard')} />;

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="text-xl font-bold text-charcoal mb-4">Google RCS: Templates & Approvals (Google RBM Standards)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <div className="bg-palePink/50 p-4 rounded-lg">
                        <p className="text-sm font-medium text-mediumGray">Total Templates</p>
                        <p className="text-2xl font-bold text-charcoal">{stats.total}</p>
                    </div>
                    <div className="bg-veryLightGreen/50 p-4 rounded-lg">
                        <p className="text-sm font-medium text-mediumGray">Approved</p>
                        <p className="text-2xl font-bold text-freshGreen">{stats.approved} ({(stats.total > 0 ? (stats.approved/stats.total*100) : 0).toFixed(1)}%)</p>
                    </div>
                    <div className="bg-veryLightAmber/50 p-4 rounded-lg">
                        <p className="text-sm font-medium text-mediumGray">Pending Review</p>
                        <p className="text-2xl font-bold text-warmAmber">{stats.pending}</p>
                    </div>
                    <div className="bg-veryLightRed/50 p-4 rounded-lg">
                        <p className="text-sm font-medium text-mediumGray">Rejected / Draft</p>
                        <p className="text-2xl font-bold text-softRed">{stats.rejected} / {stats.draft}</p>
                    </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-3 p-3 bg-softCream rounded-lg border border-dashed border-softPinkBorder">
                    <h4 className="text-sm font-semibold text-charcoal mr-2">Quick Actions:</h4>
                    <button onClick={() => setView('create-rich-media')} className="text-sm font-semibold bg-offWhite text-vibrantPink py-1.5 px-3 rounded-lg border border-lightRose hover:bg-lightRose">New Rich Media</button>
                    <button onClick={() => setView('create-carousel')} className="text-sm font-semibold bg-offWhite text-vibrantPink py-1.5 px-3 rounded-lg border border-lightRose hover:bg-lightRose">New Carousel</button>
                    <button onClick={() => setView('create-action-cards')} className="text-sm font-semibold bg-offWhite text-vibrantPink py-1.5 px-3 rounded-lg border border-lightRose hover:bg-lightRose">New Action Card</button>
                </div>
            </div>

            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                 <div className="flex flex-wrap gap-4 mb-4 items-center">
                    <select value={filterType} onChange={e => setFilterType(e.target.value as any)} className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm">
                        <option value="All">All Types</option>
                        <option value="Rich Media">Rich Media</option>
                        <option value="Carousel">Carousel</option>
                        <option value="Action Cards">Action Cards</option>
                    </select>
                    <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm">
                        <option value="All">All Statuses</option>
                        <option value="Approved">Approved</option>
                        <option value="Pending">Pending</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Draft">Draft</option>
                    </select>
                    <input type="text" placeholder="Search templates..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="flex-grow bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm"/>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-palePink text-charcoal text-xs uppercase">
                            <tr>
                                <th className="p-3">Template Name</th><th>Type</th><th>Status</th><th>Approval Date</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTemplates.map(t => (
                                <tr key={t.id} className="border-b border-veryLightPink">
                                    <td className="p-3 font-medium text-charcoal">{t.name}</td>
                                    <td className="p-3 text-mediumGray">{t.type}</td>
                                    <td className="p-3"><StatusBadge status={t.status} /></td>
                                    <td className="p-3 text-mediumGray">{t.approvalDate || '—'}</td>
                                    <td className="p-3 space-x-2">
                                        <a href="#" className="font-semibold text-vibrantPink hover:underline">View</a>
                                        <a href="#" className="font-semibold text-vibrantPink hover:underline">Edit</a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {filteredTemplates.length === 0 && <p className="text-center text-mediumGray py-8">No templates match the current filters.</p>}
                </div>
            </div>
        </div>
    );
};

export default TemplatesPage;
