
import React, { useState, useMemo, useEffect } from 'react';
import StatCard from '../StatCard';

// ==========================================
// CONFIGURATION: EMAIL REPORT TYPES & METRICS
// ==========================================

const EMAIL_REPORT_TYPES = [
    { id: 'campaign_performance', name: 'Campaign Performance', description: 'Detailed stats for specific campaigns (Opens, Clicks, Bounces).' },
    { id: 'deliverability_health', name: 'Deliverability Health', description: 'Domain reputation, bounce classifications, and spam reports.' },
    { id: 'isp_breakdown', name: 'ISP & Device Analysis', description: 'Performance breakdown by inbox provider (Gmail, Outlook) and device.' },
    { id: 'engagement_heatmap', name: 'Engagement Heatmap', description: 'Best times to send and user interaction patterns.' },
    { id: 'link_performance', name: 'Link Click Analysis', description: 'Top performing links and click maps within emails.' },
    { id: 'custom', name: 'Custom Report Builder', description: 'Build a flexible report from scratch with specific metrics.' },
];

const EMAIL_METRICS = {
    delivery: ['Total Sent', 'Delivered', 'Delivery Rate %', 'Hard Bounces', 'Soft Bounces', 'Bounce Rate %'],
    engagement: ['Unique Opens', 'Total Opens', 'Open Rate %', 'Unique Clicks', 'Total Clicks', 'Click-Through Rate (CTR)'],
    negative: ['Unsubscribes', 'Unsubscribe Rate %', 'Spam Complaints', 'Complaint Rate %'],
    technical: ['Avg. Latency', 'Mobile vs Desktop %', 'Top ISPs', 'TLS Encryption Rate'],
};

// ==========================================
// INTERNAL COMPONENT: EMAIL REPORT BUILDER
// ==========================================

const EmailReportBuilder: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedReportType, setSelectedReportType] = useState('campaign_performance');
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
            case 'campaign_performance': newMetrics = ['Total Sent', 'Delivered', 'Open Rate %', 'Click-Through Rate (CTR)', 'Bounce Rate %']; break;
            case 'deliverability_health': newMetrics = ['Delivery Rate %', 'Hard Bounces', 'Soft Bounces', 'Spam Complaints', 'Bounce Rate %']; break;
            case 'isp_breakdown': newMetrics = ['Top ISPs', 'Open Rate %', 'Mobile vs Desktop %']; break;
            case 'engagement_heatmap': newMetrics = ['Unique Opens', 'Total Clicks', 'Best Open Time']; break;
            case 'link_performance': newMetrics = ['Total Clicks', 'Unique Clicks', 'Top Link URL']; break;
            case 'custom': newMetrics = []; break;
            default: newMetrics = [...EMAIL_METRICS.delivery, ...EMAIL_METRICS.engagement];
        }
        setSelectedMetrics(newMetrics);
    }, [selectedReportType]);

    const toggleMetric = (metric: string) => {
        setSelectedMetrics(prev => prev.includes(metric) ? prev.filter(m => m !== metric) : [...prev, metric]);
    };

    const handleGenerate = () => {
        if (selectedMetrics.length === 0) {
            alert("Please select at least one metric to generate a report.");
            return;
        }
        alert(`Generating ${EMAIL_REPORT_TYPES.find(r => r.id === selectedReportType)?.name}...\nFormat: ${exportFormat.toUpperCase()}\n${isScheduled ? 'Scheduled: Yes' : 'One-time download'}`);
    };

    return (
        <div className="bg-offWhite min-h-screen animate-fade-in pb-12">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-softPinkBorder">
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">Generate Email Report</h2>
                    <p className="text-mediumGray text-sm mt-1">Create custom reports for campaigns, deliverability, and audience engagement.</p>
                </div>
                <button onClick={onBack} className="text-mediumGray hover:text-charcoal flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-palePink transition-colors border border-transparent hover:border-softPinkBorder font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" /></svg>
                    Back to Dashboard
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* 1. Report Type */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                        <h3 className="text-lg font-bold text-charcoal mb-4 flex items-center gap-2">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-vibrantPink text-white text-xs">1</span>
                            Select Report Type
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {EMAIL_REPORT_TYPES.map(type => (
                                <div 
                                    key={type.id} 
                                    onClick={() => setSelectedReportType(type.id)} 
                                    className={`relative flex items-start p-4 border rounded-xl cursor-pointer transition-all duration-200 ${selectedReportType === type.id ? 'border-vibrantPink bg-vibrantPink/5 shadow-md ring-1 ring-vibrantPink' : 'border-gray-200 hover:border-vibrantPink/50 hover:bg-gray-50 bg-white'}`}
                                >
                                    <div className={`mt-1 h-5 w-5 rounded-full border flex items-center justify-center flex-shrink-0 ${selectedReportType === type.id ? 'border-vibrantPink bg-vibrantPink' : 'border-gray-400 bg-white'}`}>
                                        {selectedReportType === type.id && <div className="h-2 w-2 bg-white rounded-full"></div>}
                                    </div>
                                    <div className="ml-4">
                                        <span className={`block text-sm font-bold ${selectedReportType === type.id ? 'text-charcoal' : 'text-gray-600'}`}>{type.name}</span>
                                        <span className="block text-xs text-mediumGray mt-1 leading-relaxed">{type.description}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 2. Date Range */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                        <h3 className="text-lg font-bold text-charcoal mb-4 flex items-center gap-2">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-vibrantPink text-white text-xs">2</span>
                            Select Date Range
                        </h3>
                        <div className="flex flex-wrap gap-3 mb-4">
                            {['today', 'yesterday', 'last_7_days', 'last_30_days', 'this_month', 'custom'].map(range => (
                                <button 
                                    key={range} 
                                    onClick={() => setDateRange(range)} 
                                    className={`px-4 py-2.5 rounded-lg text-sm font-semibold border transition-all capitalize ${dateRange === range ? 'bg-charcoal text-white border-charcoal shadow-md scale-105' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:text-charcoal'}`}
                                >
                                    {range.replace(/_/g, ' ')}
                                </button>
                            ))}
                        </div>
                        {dateRange === 'custom' && (
                            <div className="flex flex-col sm:flex-row gap-4 items-end p-5 bg-gray-50 rounded-lg border border-dashed border-softPinkBorder animate-fade-in">
                                <div className="flex-1 w-full">
                                    <label className="block text-xs font-bold text-charcoal uppercase mb-1">Start Date</label>
                                    <input 
                                        type="date" 
                                        value={customStartDate} 
                                        onChange={e => setCustomStartDate(e.target.value)} 
                                        className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none bg-white text-charcoal" 
                                    />
                                </div>
                                <div className="flex-1 w-full">
                                    <label className="block text-xs font-bold text-charcoal uppercase mb-1">End Date</label>
                                    <input 
                                        type="date" 
                                        value={customEndDate} 
                                        onChange={e => setCustomEndDate(e.target.value)} 
                                        className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none bg-white text-charcoal" 
                                    />
                                </div>
                            </div>
                        )}
                    </section>

                    {/* 3. Metrics */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-charcoal flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-vibrantPink text-white text-xs">3</span>
                                Select Metrics
                            </h3>
                            <div className="flex gap-4 text-xs font-medium">
                                <button onClick={() => setSelectedMetrics(Object.values(EMAIL_METRICS).flat())} className="text-vibrantPink hover:text-darkMagenta hover:underline">Select All</button>
                                <span className="text-gray-300">|</span>
                                <button onClick={() => setSelectedMetrics([])} className="text-mediumGray hover:text-charcoal hover:underline">Clear Selection</button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Object.entries(EMAIL_METRICS).map(([category, metrics]) => (
                                <div key={category} className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
                                    <h4 className="text-xs font-extrabold text-mediumGray uppercase mb-3 border-b border-gray-200 pb-2 tracking-wide">{category}</h4>
                                    <div className="space-y-2">
                                        {metrics.map(metric => (
                                            <label key={metric} className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all duration-200 ${selectedMetrics.includes(metric) ? 'bg-vibrantPink/10 border-vibrantPink' : 'bg-white border-gray-200 hover:border-vibrantPink/50'}`}>
                                                <div className={`w-5 h-5 rounded border flex items-center justify-center mr-3 transition-colors ${selectedMetrics.includes(metric) ? 'bg-vibrantPink border-vibrantPink' : 'bg-white border-gray-300'}`}>
                                                    {selectedMetrics.includes(metric) && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                                                </div>
                                                <input type="checkbox" className="hidden" checked={selectedMetrics.includes(metric)} onChange={() => toggleMetric(metric)} />
                                                <span className={`text-sm font-medium ${selectedMetrics.includes(metric) ? 'text-charcoal' : 'text-gray-600'}`}>{metric}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-elevated sticky top-6">
                        <h3 className="text-lg font-bold text-charcoal mb-4">Report Summary</h3>
                        
                        <div className="space-y-4 text-sm border-b border-gray-100 pb-6 mb-6">
                            <div className="flex justify-between items-center">
                                <span className="text-mediumGray font-medium">Report Type</span>
                                <span className="font-bold text-charcoal text-right max-w-[150px] truncate">{EMAIL_REPORT_TYPES.find(t => t.id === selectedReportType)?.name}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-mediumGray font-medium">Date Range</span>
                                <span className="font-bold text-charcoal capitalize">{dateRange.replace(/_/g, ' ')}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-mediumGray font-medium">Metrics</span>
                                <span className="font-bold text-vibrantPink bg-palePink px-2 py-0.5 rounded-full">{selectedMetrics.length} selected</span>
                            </div>
                        </div>

                        <div className="mb-6">
                             <label className="block text-xs font-bold text-charcoal uppercase mb-2">Export Format</label>
                             <div className="grid grid-cols-4 gap-2">
                                {['excel', 'csv', 'pdf', 'json'].map(fmt => (
                                    <button 
                                        key={fmt} 
                                        onClick={() => setExportFormat(fmt)} 
                                        className={`py-2 text-[10px] font-bold uppercase rounded-md border transition-all duration-200 ${exportFormat === fmt ? 'bg-charcoal text-white border-charcoal shadow-md' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50 hover:border-gray-400'}`}
                                    >
                                        {fmt}
                                    </button>
                                ))}
                             </div>
                        </div>

                        <div className="mb-6">
                             <div className={`p-4 border rounded-xl transition-all duration-200 ${isScheduled ? 'border-vibrantPink bg-palePink/10' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
                                 <label className="flex items-center justify-between cursor-pointer group">
                                     <span className="text-sm font-bold text-charcoal group-hover:text-vibrantPink transition-colors">Schedule Report</span>
                                     <input type="checkbox" checked={isScheduled} onChange={e => setIsScheduled(e.target.checked)} className="accent-vibrantPink h-5 w-5 cursor-pointer" />
                                 </label>
                                
                                {isScheduled && (
                                    <div className="mt-4 space-y-3 animate-fade-in pt-3 border-t border-gray-100">
                                        <div>
                                            <label className="block text-xs font-bold text-mediumGray mb-1">Frequency</label>
                                            <select value={scheduleFreq} onChange={e => setScheduleFreq(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-white text-charcoal focus:border-vibrantPink outline-none">
                                                <option>Daily</option><option>Weekly</option><option>Monthly</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-mediumGray mb-1">Email To</label>
                                            <input 
                                                type="email" 
                                                placeholder="Enter recipient email" 
                                                value={recipientEmail} 
                                                onChange={e => setRecipientEmail(e.target.value)} 
                                                className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-white text-charcoal placeholder-gray-400 focus:border-vibrantPink outline-none" 
                                            />
                                        </div>
                                    </div>
                                )}
                             </div>
                        </div>

                        <div className="mb-6">
                            <label className="block text-xs font-bold text-charcoal uppercase mb-2">Save as Template (Optional)</label>
                            <input 
                                type="text" 
                                placeholder="e.g., Monthly Newsletter Stats" 
                                value={templateName} 
                                onChange={e => setTemplateName(e.target.value)} 
                                className="w-full p-3 border border-gray-300 rounded-lg text-sm bg-white text-charcoal placeholder-gray-400 focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink/20 outline-none transition-shadow" 
                            />
                        </div>

                        <button 
                            onClick={handleGenerate} 
                            disabled={selectedMetrics.length === 0}
                            className="w-full bg-vibrantPink hover:bg-darkMagenta text-white font-bold py-3.5 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform active:scale-[0.98] disabled:bg-gray-300 disabled:shadow-none disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4-4m0 0L8 8m4-4v12" /></svg>
                            Generate Report
                        </button>
                        {selectedMetrics.length === 0 && <p className="text-center text-xs text-softRed mt-2">Please select at least one metric.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Types & Mock Data ---

interface EmailCampaignStats {
    id: string;
    name: string;
    date: string;
    sent: number;
    delivered: number;
    opens: number;
    clicks: number;
    bounces: number;
    unsubscribes: number;
    spamReports: number;
}

const MOCK_CAMPAIGN_DATA: EmailCampaignStats[] = [
    { id: 'c1', name: 'January Newsletter', date: '2024-01-15', sent: 5000, delivered: 4950, opens: 1485, clicks: 350, bounces: 50, unsubscribes: 12, spamReports: 2 },
    { id: 'c2', name: 'Product Launch: Model X', date: '2024-02-01', sent: 12000, delivered: 11500, opens: 4600, clicks: 1200, bounces: 500, unsubscribes: 45, spamReports: 8 },
    { id: 'c3', name: 'Valentine\'s Day Sale', date: '2024-02-10', sent: 8500, delivered: 8415, opens: 2520, clicks: 840, bounces: 85, unsubscribes: 25, spamReports: 1 },
    { id: 'c4', name: 'Weekly Digest #42', date: '2024-02-20', sent: 5200, delivered: 5180, opens: 1800, clicks: 220, bounces: 20, unsubscribes: 5, spamReports: 0 },
    { id: 'c5', name: 'Webinar Invitation', date: '2024-02-25', sent: 3000, delivered: 2995, opens: 1350, clicks: 450, bounces: 5, unsubscribes: 3, spamReports: 0 },
    { id: 'c6', name: 'Cart Abandonment - Auto', date: '2024-02-26', sent: 150, delivered: 148, opens: 90, clicks: 45, bounces: 2, unsubscribes: 0, spamReports: 0 },
    { id: 'c7', name: 'Monthly Statement', date: '2024-02-28', sent: 4500, delivered: 4200, opens: 3800, clicks: 150, bounces: 300, unsubscribes: 8, spamReports: 5 },
];

// --- Chart Components ---

const FunnelChart = ({ data }: { data: { label: string; value: number; color: string; percentage: number }[] }) => {
    const maxValue = Math.max(...data.map(d => d.value));
    
    return (
        <div className="space-y-4">
            {data.map((item, index) => (
                <div key={item.label} className="relative group">
                    <div className="flex justify-between text-sm mb-1">
                        <span className="font-semibold text-charcoal">{item.label}</span>
                        <div className="text-right">
                            <span className="font-bold text-charcoal block">{item.value.toLocaleString()}</span>
                            {index > 0 && <span className="text-xs text-mediumGray">({item.percentage.toFixed(1)}% of sent)</span>}
                        </div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-r-lg h-8 overflow-hidden relative">
                        <div 
                            className={`h-full rounded-r-lg transition-all duration-500 ease-out ${item.color}`} 
                            style={{ width: `${(item.value / maxValue) * 100}%` }}
                        ></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

const EmailAnalyticsPage: React.FC = () => {
    const [showReportBuilder, setShowReportBuilder] = useState(false);
    
    // Filters
    const [dateRange, setDateRange] = useState('Last 30 Days');
    const [selectedCampaign, setSelectedCampaign] = useState('All Campaigns');
    
    // Derived Data
    const filteredData = useMemo(() => {
        if (selectedCampaign === 'All Campaigns') return MOCK_CAMPAIGN_DATA;
        return MOCK_CAMPAIGN_DATA.filter(c => c.name === selectedCampaign);
    }, [selectedCampaign]);

    const aggregate = useMemo(() => {
        return filteredData.reduce((acc, curr) => ({
            sent: acc.sent + curr.sent,
            delivered: acc.delivered + curr.delivered,
            opens: acc.opens + curr.opens,
            clicks: acc.clicks + curr.clicks,
            bounces: acc.bounces + curr.bounces,
            unsubscribes: acc.unsubscribes + curr.unsubscribes,
            spamReports: acc.spamReports + curr.spamReports
        }), { sent: 0, delivered: 0, opens: 0, clicks: 0, bounces: 0, unsubscribes: 0, spamReports: 0 });
    }, [filteredData]);

    const deliveryRate = aggregate.sent > 0 ? (aggregate.delivered / aggregate.sent) * 100 : 0;
    const openRate = aggregate.delivered > 0 ? (aggregate.opens / aggregate.delivered) * 100 : 0;
    const clickRate = aggregate.delivered > 0 ? (aggregate.clicks / aggregate.delivered) * 100 : 0;
    const bounceRate = aggregate.sent > 0 ? (aggregate.bounces / aggregate.sent) * 100 : 0;

    const funnelData = [
        { label: 'Sent', value: aggregate.sent, color: 'bg-blue-200', percentage: 100 },
        { label: 'Delivered', value: aggregate.delivered, color: 'bg-blue-300', percentage: deliveryRate },
        { label: 'Opened', value: aggregate.opens, color: 'bg-blue-400', percentage: (aggregate.opens / aggregate.sent) * 100 },
        { label: 'Clicked', value: aggregate.clicks, color: 'bg-vibrantPink', percentage: (aggregate.clicks / aggregate.sent) * 100 },
    ];

    if (showReportBuilder) {
        return <EmailReportBuilder onBack={() => setShowReportBuilder(false)} />;
    }

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            {/* Header & Filters */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-softPinkBorder pb-6">
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">Email Analytics Dashboard</h2>
                    <p className="text-mediumGray mt-1">Track campaign performance, engagement, and deliverability.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <select 
                        value={selectedCampaign} 
                        onChange={(e) => setSelectedCampaign(e.target.value)} 
                        className="bg-white border border-softPinkBorder rounded-lg px-3 py-2 text-sm font-medium text-charcoal focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none shadow-sm"
                    >
                        <option>All Campaigns</option>
                        {MOCK_CAMPAIGN_DATA.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                    </select>
                    <select 
                        value={dateRange} 
                        onChange={(e) => setDateRange(e.target.value)} 
                        className="bg-white border border-softPinkBorder rounded-lg px-3 py-2 text-sm font-medium text-charcoal focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none shadow-sm"
                    >
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>This Month</option>
                        <option>Last Month</option>
                    </select>
                    <button 
                        onClick={() => setShowReportBuilder(true)}
                        className="bg-vibrantPink hover:bg-darkMagenta text-white px-4 py-2 rounded-lg text-sm font-bold shadow-subtle transition-colors flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        Generate Custom Report
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <StatCard stat={{ title: 'Total Sent', value: aggregate.sent.toLocaleString(), change: '', changeType: 'increase', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> } as any} />
                <StatCard stat={{ title: 'Delivery Rate', value: `${deliveryRate.toFixed(1)}%`, change: `${aggregate.bounces} Bounced`, changeType: deliveryRate > 98 ? 'increase' : 'decrease', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> } as any} />
                <StatCard stat={{ title: 'Open Rate', value: `${openRate.toFixed(1)}%`, change: `${aggregate.opens} Opens`, changeType: 'increase', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg> } as any} />
                <StatCard stat={{ title: 'Click Rate', value: `${clickRate.toFixed(1)}%`, change: `${aggregate.clicks} Clicks`, changeType: 'increase', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg> } as any} />
                <StatCard stat={{ title: 'Unsubscribes', value: aggregate.unsubscribes.toString(), change: `${aggregate.spamReports} Spam Reports`, changeType: 'decrease', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6" /></svg> } as any} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Engagement Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <h3 className="text-lg font-bold text-charcoal mb-6">Engagement Over Time</h3>
                    <div className="h-64 flex items-end justify-between gap-2 px-2 relative">
                        {/* Simple Bar Chart Visualization */}
                        {filteredData.slice(0, 10).map((camp) => {
                            const maxOpen = Math.max(...filteredData.map(c => c.opens));
                            const heightPercent = (camp.opens / maxOpen) * 100;
                            return (
                                <div key={camp.id} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                                    <div className="w-full max-w-[40px] flex items-end justify-center gap-1 h-full">
                                        <div 
                                            style={{ height: `${heightPercent}%` }} 
                                            className="w-1/2 bg-blue-200 rounded-t hover:bg-blue-300 transition-all relative"
                                        ></div>
                                        <div 
                                            style={{ height: `${(camp.clicks / maxOpen) * 100}%` }} 
                                            className="w-1/2 bg-vibrantPink rounded-t hover:bg-darkMagenta transition-all"
                                        ></div>
                                    </div>
                                    <p className="text-[10px] text-mediumGray mt-2 truncate w-full text-center">{camp.date.slice(5)}</p>
                                    
                                    {/* Tooltip */}
                                    <div className="absolute bottom-16 hidden group-hover:block z-10 bg-charcoal text-white text-xs p-2 rounded shadow-lg whitespace-nowrap">
                                        <div className="font-bold mb-1">{camp.name}</div>
                                        <div>Opens: {camp.opens}</div>
                                        <div>Clicks: {camp.clicks}</div>
                                    </div>
                                </div>
                            );
                        })}
                        
                        {/* Background Grid Lines */}
                        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-2 pb-6">
                            <div className="border-b border-gray-100 w-full h-full"></div>
                            <div className="border-b border-gray-100 w-full h-full"></div>
                            <div className="border-b border-gray-100 w-full h-full"></div>
                            <div className="border-b border-gray-100 w-full h-full"></div>
                        </div>
                    </div>
                    <div className="flex justify-center gap-6 mt-4 text-xs font-medium text-gray-600">
                        <div className="flex items-center gap-2"><span className="w-3 h-3 bg-blue-200 rounded-sm"></span> Opens</div>
                        <div className="flex items-center gap-2"><span className="w-3 h-3 bg-vibrantPink rounded-sm"></span> Clicks</div>
                    </div>
                </div>

                {/* Conversion Funnel */}
                <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <h3 className="text-lg font-bold text-charcoal mb-6">Delivery Funnel</h3>
                    <FunnelChart data={funnelData} />
                    
                    <div className="mt-8 pt-6 border-t border-veryLightPink">
                        <h4 className="text-sm font-bold text-charcoal mb-3">Negative Signals</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                                <p className="text-xs text-mediumGray">Bounce Rate</p>
                                <p className={`text-lg font-bold ${bounceRate > 5 ? 'text-red-600' : 'text-charcoal'}`}>{bounceRate.toFixed(2)}%</p>
                            </div>
                            <div className="p-3 bg-orange-50 rounded-lg border border-orange-100">
                                <p className="text-xs text-mediumGray">Spam Rate</p>
                                <p className="text-lg font-bold text-charcoal">{(aggregate.spamReports / aggregate.sent * 100).toFixed(3)}%</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Detailed Table */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-charcoal">Campaign Performance Details</h3>
                    <div className="relative">
                        <input type="text" placeholder="Search campaigns..." className="pl-9 pr-4 py-2 border border-softPinkBorder rounded-lg text-sm focus:outline-none focus:border-vibrantPink" />
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3 top-3 text-mediumGray" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-palePink text-charcoal text-xs uppercase font-semibold">
                            <tr>
                                <th className="px-4 py-3 rounded-l-lg">Campaign Name</th>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3 text-right">Sent</th>
                                <th className="px-4 py-3 text-right">Delivered</th>
                                <th className="px-4 py-3 text-right">Open Rate</th>
                                <th className="px-4 py-3 text-right">CTR</th>
                                <th className="px-4 py-3 text-right">Bounces</th>
                                <th className="px-4 py-3 rounded-r-lg text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-veryLightPink">
                            {filteredData.map(camp => {
                                const cOpenRate = (camp.opens / camp.delivered * 100).toFixed(1);
                                const cClickRate = (camp.clicks / camp.delivered * 100).toFixed(1);
                                return (
                                    <tr key={camp.id} className="hover:bg-softCream transition-colors">
                                        <td className="px-4 py-3 font-medium text-charcoal">{camp.name}</td>
                                        <td className="px-4 py-3 text-mediumGray">{camp.date}</td>
                                        <td className="px-4 py-3 text-right font-mono">{camp.sent.toLocaleString()}</td>
                                        <td className="px-4 py-3 text-right font-mono">{camp.delivered.toLocaleString()}</td>
                                        <td className="px-4 py-3 text-right font-mono">
                                            <span className={`${parseFloat(cOpenRate) > 20 ? 'text-freshGreen' : 'text-charcoal'}`}>{cOpenRate}%</span>
                                        </td>
                                        <td className="px-4 py-3 text-right font-mono">
                                            <span className={`${parseFloat(cClickRate) > 2 ? 'text-vibrantPink font-bold' : 'text-charcoal'}`}>{cClickRate}%</span>
                                        </td>
                                        <td className="px-4 py-3 text-right font-mono text-softRed">{camp.bounces}</td>
                                        <td className="px-4 py-3 text-right">
                                            <button className="text-vibrantPink hover:underline text-xs font-bold">View Report</button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default EmailAnalyticsPage;
