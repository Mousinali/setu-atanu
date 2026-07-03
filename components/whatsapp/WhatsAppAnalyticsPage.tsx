
import React, { useState, useEffect, useMemo } from 'react';
import StatCard from '../StatCard';
import { WhatsAppCampaign, WhatsAppCampaignStatus, WhatsAppTemplateCategory, WhatsAppQualityRating } from '../../types';

// ==========================================
// INTERNAL COMPONENT: REPORT BUILDER
// ==========================================

const REPORT_TYPES = [
    { id: 'conversation_summary', name: 'Conversation Summary', description: 'Overview of all conversation types and costs.' },
    { id: 'template_performance', name: 'Template Performance', description: 'Delivery, read, and engagement rates per template.' },
    { id: 'quality_rating', name: 'Quality Rating History', description: 'Historical quality score trends and block/report rates.' },
    { id: 'agent_performance', name: 'Agent Performance', description: 'Metrics on agent response times and resolution rates.' },
    { id: 'cost_billing', name: 'Cost & Billing', description: 'Detailed cost breakdown by category and country.' },
    { id: 'custom', name: 'Custom Report Builder', description: 'Build a report from scratch with specific metrics.' },
];

const METRICS = {
    conversation: ['Total Conversations', 'Business-Initiated', 'User-Initiated', 'Free-Tier', 'Category Breakdown'],
    message: ['Messages Sent', 'Messages Delivered', 'Messages Read', 'Delivery Rate %', 'Read Rate %', 'Messages Failed'],
    engagement: ['Click-Through Rate (CTR)', 'Button Clicks', 'Reply Rate', 'Avg Response Time'],
    quality: ['Quality Rating', 'Block Rate', 'Report Rate', 'Quality Score Trend'],
    cost: ['Total Cost', 'Cost by Category', 'Cost per Conversation', 'Free vs Paid'],
};

const InternalReportBuilder: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedReportType, setSelectedReportType] = useState('conversation_summary');
    const [dateRange, setDateRange] = useState('last_7_days');
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');
    const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
    const [exportFormat, setExportFormat] = useState('excel');
    const [isScheduled, setIsScheduled] = useState(false);
    const [scheduleFreq, setScheduleFreq] = useState('Daily');
    const [scheduleTime, setScheduleTime] = useState('09:00');
    const [recipientEmail, setRecipientEmail] = useState('');
    const [templateName, setTemplateName] = useState('');

    // Auto-select metrics based on report type
    useEffect(() => {
        let newMetrics: string[] = [];
        switch (selectedReportType) {
            case 'conversation_summary': newMetrics = [...METRICS.conversation, 'Total Cost']; break;
            case 'template_performance': newMetrics = [...METRICS.message, ...METRICS.engagement]; break;
            case 'quality_rating': newMetrics = METRICS.quality; break;
            case 'agent_performance': newMetrics = METRICS.engagement; break;
            case 'cost_billing': newMetrics = METRICS.cost; break;
            case 'custom': newMetrics = []; break;
            default: newMetrics = [...METRICS.conversation];
        }
        setSelectedMetrics(newMetrics);
    }, [selectedReportType]);

    const toggleMetric = (metric: string) => {
        setSelectedMetrics(prev => prev.includes(metric) ? prev.filter(m => m !== metric) : [...prev, metric]);
    };

    const handleGenerate = () => {
        alert(`Generating ${REPORT_TYPES.find(r => r.id === selectedReportType)?.name}...\nFormat: ${exportFormat.toUpperCase()}\n${isScheduled ? 'Scheduled: Yes' : 'One-time download'}`);
    };

    return (
        <div className="bg-offWhite min-h-screen animate-fade-in">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-softPinkBorder">
                <div><h2 className="text-2xl font-bold text-charcoal">Generate Custom Report</h2><p className="text-mediumGray text-sm">Meta 2025 Analytics Standards</p></div>
                <button onClick={onBack} className="text-mediumGray hover:text-charcoal flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-palePink transition-colors border border-transparent hover:border-softPinkBorder">
                    Back to Dashboard
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* 1. Report Type */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                        <h3 className="text-lg font-bold text-charcoal mb-4">1. Select Report Type</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {REPORT_TYPES.map(type => (
                                <div key={type.id} onClick={() => setSelectedReportType(type.id)} className={`flex items-start p-3 border rounded-lg cursor-pointer transition-all ${selectedReportType === type.id ? 'border-vibrantPink bg-palePink shadow-sm' : 'border-gray-200 hover:bg-softCream'}`}>
                                    <div className={`mt-1 h-4 w-4 rounded-full border flex items-center justify-center flex-shrink-0 ${selectedReportType === type.id ? 'border-vibrantPink' : 'border-gray-400'}`}>{selectedReportType === type.id && <div className="h-2 w-2 bg-vibrantPink rounded-full"></div>}</div>
                                    <div className="ml-3"><span className="block text-sm font-semibold text-charcoal">{type.name}</span><span className="block text-xs text-mediumGray mt-0.5">{type.description}</span></div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 2. Date Range */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                        <h3 className="text-lg font-bold text-charcoal mb-4">2. Select Date Range</h3>
                        <div className="flex flex-wrap gap-3 mb-4">
                            {['today', 'yesterday', 'last_7_days', 'last_30_days', 'this_month', 'custom'].map(range => (
                                <button key={range} onClick={() => setDateRange(range)} className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors capitalize ${dateRange === range ? 'bg-charcoal text-white border-charcoal shadow-lg' : 'bg-white text-charcoal border-gray-300 hover:bg-gray-50'}`}>{range.replace(/_/g, ' ')}</button>
                            ))}
                        </div>
                        {dateRange === 'custom' && (
                            <div className="flex gap-4 items-center p-4 bg-softCream rounded-lg border border-dashed border-mediumGray/30 animate-fade-in">
                                <div className="flex-1"><label className="block text-xs font-bold text-mediumGray mb-1">From</label><input type="date" value={customStartDate} onChange={e => setCustomStartDate(e.target.value)} className="w-full p-2 border rounded text-sm" /></div>
                                <div className="flex-1"><label className="block text-xs font-bold text-mediumGray mb-1">To</label><input type="date" value={customEndDate} onChange={e => setCustomEndDate(e.target.value)} className="w-full p-2 border rounded text-sm" /></div>
                            </div>
                        )}
                    </section>

                    {/* 3. Metrics */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                        <div className="flex justify-between items-center mb-4"><h3 className="text-lg font-bold text-charcoal">3. Select Metrics</h3><div className="flex gap-2 text-xs"><button onClick={() => setSelectedMetrics(Object.values(METRICS).flat())} className="text-vibrantPink hover:underline">Select All</button><span>|</span><button onClick={() => setSelectedMetrics([])} className="text-mediumGray hover:underline">Clear</button></div></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Object.entries(METRICS).map(([category, metrics]) => (
                                <div key={category} className="bg-softCream/30 p-4 rounded-lg border border-gray-100">
                                    <h4 className="text-xs font-bold text-charcoal uppercase mb-3 border-b border-gray-200 pb-2">{category}</h4>
                                    <div className="space-y-2">
                                        {metrics.map(metric => (
                                            <div key={metric} onClick={() => toggleMetric(metric)} className={`flex items-center p-2 rounded cursor-pointer transition-colors select-none ${selectedMetrics.includes(metric) ? 'bg-palePink/60' : 'hover:bg-white'}`}>
                                                <div className={`w-4 h-4 rounded border flex items-center justify-center mr-3 ${selectedMetrics.includes(metric) ? 'bg-vibrantPink border-vibrantPink' : 'bg-white border-gray-300'}`}>{selectedMetrics.includes(metric) && <span className="text-white text-xs">✓</span>}</div>
                                                <span className="text-sm text-charcoal">{metric}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-lg sticky top-6">
                        <h3 className="text-lg font-bold text-charcoal mb-4">Report Summary</h3>
                        <div className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
                            <div className="flex justify-between"><span className="text-mediumGray">Type:</span><span className="font-semibold text-charcoal text-right truncate w-32">{REPORT_TYPES.find(t => t.id === selectedReportType)?.name}</span></div>
                            <div className="flex justify-between"><span className="text-mediumGray">Date:</span><span className="font-semibold text-charcoal capitalize">{dateRange.replace(/_/g, ' ')}</span></div>
                            <div className="flex justify-between"><span className="text-mediumGray">Metrics:</span><span className="font-semibold text-vibrantPink">{selectedMetrics.length} selected</span></div>
                        </div>
                        <div className="mb-6">
                             <label className="block text-xs font-bold text-mediumGray uppercase mb-2">Export Format</label>
                             <div className="grid grid-cols-4 gap-2">
                                {['excel', 'csv', 'pdf', 'json'].map(fmt => (
                                    <button key={fmt} onClick={() => setExportFormat(fmt)} className={`py-2 text-[10px] font-bold uppercase rounded-md border ${exportFormat === fmt ? 'bg-charcoal text-white border-charcoal' : 'bg-white text-mediumGray border-gray-200'}`}>{fmt}</button>
                                ))}
                             </div>
                        </div>
                        <div className="mb-6">
                             <div className={`p-3 border rounded-lg transition-all ${isScheduled ? 'border-vibrantPink bg-palePink/20' : 'border-gray-200'}`}>
                                 <label className="flex items-center justify-between cursor-pointer"><span className="text-sm font-bold text-charcoal">Schedule Report</span><input type="checkbox" checked={isScheduled} onChange={e => setIsScheduled(e.target.checked)} className="accent-vibrantPink h-5 w-5" /></label>
                                {isScheduled && (
                                    <div className="mt-3 space-y-2 animate-fade-in pt-2 border-t border-softPinkBorder/50">
                                        <select value={scheduleFreq} onChange={e => setScheduleFreq(e.target.value)} className="w-full p-2 border rounded text-xs"><option>Daily</option><option>Weekly</option><option>Monthly</option></select>
                                        <input type="email" placeholder="Recipient Email" value={recipientEmail} onChange={e => setRecipientEmail(e.target.value)} className="w-full p-2 border rounded text-xs" />
                                    </div>
                                )}
                             </div>
                        </div>
                        <div className="mb-6"><label className="block text-xs font-bold text-mediumGray uppercase mb-2">Save Template</label><input type="text" placeholder="Optional template name" value={templateName} onChange={e => setTemplateName(e.target.value)} className="w-full p-2 border rounded text-sm" /></div>
                        <button onClick={handleGenerate} className="w-full bg-vibrantPink hover:bg-darkMagenta text-white font-bold py-3 px-4 rounded-lg shadow-md transition-all">Generate Report</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ==========================================
// MAIN ANALYTICS DASHBOARD
// ==========================================

// --- Types ---
interface AnalyticsSummary {
    totalConversations: number;
    businessInitiated: number;
    userInitiated: number;
    freeTier: number;
    paid: number;
    active: number;
    resolved: number;
    cost24h: number;
}

interface MessageMetrics {
    deliveryRate: number;
    readRate: number;
}

interface QualityStatus {
    rating: WhatsAppQualityRating;
    status: string;
    blockRate: string;
    reportRate: string;
    lastUpdated: string;
}

interface MessagingLimit {
    tier: string;
    limit: number;
    used: number;
    resetIn: string;
}

interface TemplateStat {
    id: string;
    name: string;
    category: WhatsAppTemplateCategory;
    status: string;
    quality: WhatsAppQualityRating;
    sent: number;
    deliveryRate: number;
    readRate: number;
    ctr: number;
}

// --- Mock Data ---
const MOCK_SUMMARY: AnalyticsSummary = { totalConversations: 4500, businessInitiated: 3200, userInitiated: 1300, freeTier: 500, paid: 4000, active: 125, resolved: 4375, cost24h: 15840 };
const MOCK_MSG_METRICS: MessageMetrics = { deliveryRate: 98.6, readRate: 87.5 };
const MOCK_QUALITY: QualityStatus = { rating: 'GREEN', status: 'Connected', blockRate: '0.2%', reportRate: '0.01%', lastUpdated: '2 hours ago' };
const MOCK_LIMITS: MessagingLimit = { tier: 'Tier 2', limit: 10000, used: 4500, resetIn: '18h 24m' };
const MOCK_TEMPLATES: TemplateStat[] = [
    { id: 't1', name: 'summer_sale_2025', category: 'MARKETING', status: 'APPROVED', quality: 'GREEN', sent: 12500, deliveryRate: 99.1, readRate: 82.5, ctr: 12.4 },
    { id: 't2', name: 'order_update_v3', category: 'UTILITY', status: 'APPROVED', quality: 'GREEN', sent: 8400, deliveryRate: 99.8, readRate: 94.2, ctr: 0 },
    { id: 't3', name: 'auth_otp_code', category: 'AUTHENTICATION', status: 'APPROVED', quality: 'GREEN', sent: 4200, deliveryRate: 100, readRate: 98.1, ctr: 0 },
    { id: 't4', name: 'feedback_request', category: 'MARKETING', status: 'FLAGGED', quality: 'YELLOW', sent: 2100, deliveryRate: 96.5, readRate: 45.2, ctr: 1.2 },
];

// --- Helper Components ---
const formatNumber = (num: number) => new Intl.NumberFormat('en-IN').format(num);
const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
const QualityBadge: React.FC<{ rating: WhatsAppQualityRating }> = ({ rating }) => {
    const config = {
        GREEN: { color: 'bg-freshGreen', text: 'High', icon: '🟢' },
        YELLOW: { color: 'bg-warmAmber', text: 'Medium', icon: '🟡' },
        RED: { color: 'bg-softRed', text: 'Low', icon: '🔴' },
        UNKNOWN: { color: 'bg-gray-400', text: 'Unknown', icon: '⚪' }
    }[rating] || { color: 'bg-gray-400', text: '-', icon: '-' };
    return <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-white ${config.color}`}>{config.icon} {config.text}</span>;
};

const WhatsAppAnalyticsPage: React.FC = () => {
    const [dateRange, setDateRange] = useState('Last 7 Days');
    const [showReportBuilder, setShowReportBuilder] = useState(false);

    if (showReportBuilder) {
        return <InternalReportBuilder onBack={() => setShowReportBuilder(false)} />;
    }

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-softPinkBorder pb-6">
                <div><h2 className="text-2xl font-bold text-charcoal">WhatsApp Analytics & Reports</h2><p className="text-mediumGray text-sm mt-1">Performance insights, quality monitoring, and billing.</p></div>
                <div className="flex gap-3">
                    <select value={dateRange} onChange={e => setDateRange(e.target.value)} className="bg-white border border-softPinkBorder rounded-lg px-4 py-2 text-sm font-medium text-charcoal"><option>Today</option><option>Yesterday</option><option>Last 7 Days</option><option>Last 30 Days</option></select>
                    <button onClick={() => setShowReportBuilder(true)} className="bg-offWhite border border-vibrantPink text-vibrantPink hover:bg-vibrantPink hover:text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors flex items-center gap-2 shadow-sm">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        Generate Custom Report
                    </button>
                </div>
            </div>

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Quality Rating */}
                <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm flex flex-col relative overflow-hidden">
                    {MOCK_QUALITY.rating === 'RED' && <div className="absolute top-0 left-0 w-full h-1 bg-softRed animate-pulse"></div>}
                    <div className="flex justify-between items-start mb-4"><div><h3 className="text-lg font-bold text-charcoal">Quality Rating</h3><p className="text-xs text-mediumGray">Updated {MOCK_QUALITY.lastUpdated}</p></div><QualityBadge rating={MOCK_QUALITY.rating} /></div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="p-3 bg-offWhite rounded-lg border border-softPinkBorder"><p className="text-xs text-mediumGray uppercase font-semibold">Block Rate</p><p className="text-lg font-mono font-bold text-charcoal">{MOCK_QUALITY.blockRate}</p></div>
                        <div className="p-3 bg-offWhite rounded-lg border border-softPinkBorder"><p className="text-xs text-mediumGray uppercase font-semibold">Report Rate</p><p className="text-lg font-mono font-bold text-charcoal">{MOCK_QUALITY.reportRate}</p></div>
                    </div>
                    <div className="mt-auto"><p className={`text-xs p-2 rounded border ${MOCK_QUALITY.rating === 'GREEN' ? 'text-green-800 bg-green-50 border-green-200' : 'text-red-800 bg-red-50 border-red-200'}`}>{MOCK_QUALITY.rating === 'GREEN' ? '✅ High Quality: Excellent health.' : '⚠️ Check recent campaigns.'}</p></div>
                </div>

                {/* Limits */}
                <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm flex flex-col">
                    <div className="flex justify-between items-start mb-4"><div><h3 className="text-lg font-bold text-charcoal">Messaging Limits</h3><p className="text-xs text-mediumGray">Outbound 24h Volume</p></div><span className="px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded text-xs font-bold">{MOCK_LIMITS.tier}</span></div>
                    <div className="mb-4">
                         <div className="flex justify-between text-sm mb-1"><span className="font-medium text-charcoal">{formatNumber(MOCK_LIMITS.used)} used</span><span className="text-mediumGray">{formatNumber(MOCK_LIMITS.limit)} limit</span></div>
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden"><div className="bg-vibrantPink h-full rounded-full" style={{ width: `${(MOCK_LIMITS.used / MOCK_LIMITS.limit) * 100}%` }}></div></div>
                         <p className="text-xs text-mediumGray mt-2 text-right">Resets in {MOCK_LIMITS.resetIn}</p>
                    </div>
                    <div className="mt-auto p-3 bg-softCream rounded-lg border border-dashed border-lightRose"><h4 className="text-xs font-bold text-charcoal mb-1">Upgrade to Tier 3 (100k):</h4><p className="text-[10px] text-mediumGray">⏳ Need 500 more msgs in 2 days</p></div>
                </div>

                {/* Cost */}
                <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm flex flex-col">
                     <h3 className="text-lg font-bold text-charcoal mb-4">24h Snapshot</h3>
                     <div className="grid grid-cols-2 gap-4 mb-4">
                         <div><p className="text-xs text-mediumGray">Total Convs</p><p className="text-2xl font-bold text-charcoal">{formatNumber(MOCK_SUMMARY.totalConversations)}</p></div>
                          <div><p className="text-xs text-mediumGray">Est. Cost</p><p className="text-2xl font-bold text-vibrantPink">{formatCurrency(MOCK_SUMMARY.cost24h)}</p></div>
                     </div>
                     <div className="space-y-2 text-sm border-t border-softPinkBorder pt-3">
                         <div className="flex justify-between"><span className="text-mediumGray">Delivery Rate</span><span className="font-mono font-semibold text-charcoal">{MOCK_MSG_METRICS.deliveryRate}%</span></div>
                          <div className="flex justify-between"><span className="text-mediumGray">Read Rate</span><span className="font-mono font-semibold text-charcoal">{MOCK_MSG_METRICS.readRate}%</span></div>
                     </div>
                </div>
            </div>

            {/* Key Metrics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[{ title: 'Total Conversations', value: formatNumber(MOCK_SUMMARY.totalConversations), change: '+12.5%', changeType: 'increase' }, { title: 'Messages Delivered', value: `${MOCK_MSG_METRICS.deliveryRate}%`, change: '+0.2%', changeType: 'increase' }, { title: 'Read Rate', value: `${MOCK_MSG_METRICS.readRate}%`, change: '-1.1%', changeType: 'decrease' }, { title: 'User Responses', value: formatNumber(MOCK_SUMMARY.userInitiated), change: '+5.3%', changeType: 'increase' }].map((stat, i) => (<StatCard key={i} stat={stat as any} />))}
            </section>

            {/* Template Table */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="text-lg font-bold text-charcoal mb-4">Template Performance</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-palePink text-charcoal text-xs uppercase font-semibold"><tr><th className="px-4 py-3">Template Name</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Quality</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Sent</th><th className="px-4 py-3 text-right">Delivered</th><th className="px-4 py-3 text-right">Read</th><th className="px-4 py-3 text-right">CTR</th></tr></thead>
                        <tbody className="divide-y divide-veryLightPink">
                            {MOCK_TEMPLATES.map((t) => (
                                <tr key={t.id} className="hover:bg-softCream transition-colors">
                                    <td className="px-4 py-3 font-medium text-charcoal">{t.name}</td>
                                    <td className="px-4 py-3"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">{t.category}</span></td>
                                    <td className="px-4 py-3"><QualityBadge rating={t.quality} /></td>
                                    <td className="px-4 py-3"><span className={`text-xs font-semibold ${t.status === 'APPROVED' ? 'text-freshGreen' : 'text-softRed'}`}>{t.status}</span></td>
                                    <td className="px-4 py-3 text-right font-mono">{formatNumber(t.sent)}</td>
                                    <td className="px-4 py-3 text-right font-mono">{t.deliveryRate}%</td>
                                    <td className="px-4 py-3 text-right font-mono">{t.readRate}%</td>
                                    <td className="px-4 py-3 text-right font-mono">{t.ctr > 0 ? `${t.ctr}%` : '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default WhatsAppAnalyticsPage;
