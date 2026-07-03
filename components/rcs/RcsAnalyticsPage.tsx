
import React, { useState, useEffect } from 'react';
import StatCard from '../StatCard';

// ==========================================
// CONFIGURATION: RCS REPORT TYPES & METRICS
// ==========================================

const RCS_REPORT_TYPES = [
    { id: 'campaign_performance', name: 'Campaign Performance', description: 'Delivery and read rates across specific campaigns.' },
    { id: 'rbm_agent_stats', name: 'RBM Agent Stats', description: 'Aggregate performance of your RBM agent identity.' },
    { id: 'rich_media_engagement', name: 'Rich Media Engagement', description: 'Deep dive into card views, carousel swipes, and video plays.' },
    { id: 'carrier_breakdown', name: 'Carrier Breakdown', description: 'Delivery performance split by network (Jio, Airtel, VI, BSNL).' },
    { id: 'fallback_analysis', name: 'SMS Fallback Analysis', description: 'Success rates of RCS delivery vs SMS fallback triggers.' },
    { id: 'custom', name: 'Custom Report Builder', description: 'Build a report from scratch with specific metrics.' },
];

const RCS_METRICS = {
    traffic: ['Total Sent', 'RCS Delivered', 'RCS Read', 'Failed (RCS)', 'Fallback to SMS Sent', 'Fallback Delivered'],
    engagement: ['Rich Card Views', 'Carousel Swipes', 'Video Plays', 'Button Clicks', 'Suggestion Chip Taps', 'Avg. Interaction Time'],
    technical: ['Avg. Latency (Jio)', 'Avg. Latency (Airtel)', 'Avg. Latency (VI)', 'Device Capabilities Match %'],
    cost: ['Total RCS Cost', 'Total Fallback Cost', 'Cost per Conversation', 'Cost per Interaction'],
};

// ==========================================
// INTERNAL COMPONENT: RCS REPORT BUILDER
// ==========================================

const RcsReportBuilder: React.FC<{ onBack: () => void }> = ({ onBack }) => {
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
            case 'campaign_performance': newMetrics = ['Total Sent', 'RCS Delivered', 'RCS Read', 'Button Clicks', 'Total RCS Cost']; break;
            case 'rbm_agent_stats': newMetrics = [...RCS_METRICS.traffic, ...RCS_METRICS.engagement]; break;
            case 'rich_media_engagement': newMetrics = RCS_METRICS.engagement; break;
            case 'carrier_breakdown': newMetrics = ['Total Sent', 'RCS Delivered', 'Avg. Latency (Jio)', 'Avg. Latency (Airtel)', 'Avg. Latency (VI)']; break;
            case 'fallback_analysis': newMetrics = ['Failed (RCS)', 'Fallback to SMS Sent', 'Fallback Delivered', 'Total Fallback Cost']; break;
            case 'custom': newMetrics = []; break;
            default: newMetrics = [...RCS_METRICS.traffic];
        }
        setSelectedMetrics(newMetrics);
    }, [selectedReportType]);

    const toggleMetric = (metric: string) => {
        setSelectedMetrics(prev => prev.includes(metric) ? prev.filter(m => m !== metric) : [...prev, metric]);
    };

    // --- DUMMY DATA GENERATOR ---
    const generateDummyData = () => {
        const rows = 15; // Generate 15 rows of dummy data
        const data = [];
        const baseDate = new Date();
        
        for(let i=0; i<rows; i++) {
            const date = new Date(baseDate);
            date.setDate(date.getDate() - i);
            const row: any = {
                Date: date.toISOString().split('T')[0],
                Campaign_Name: `RCS Campaign ${String.fromCharCode(65+i)}`, // Campaign A, B...
                Report_Type: RCS_REPORT_TYPES.find(t => t.id === selectedReportType)?.name
            };
            
            selectedMetrics.forEach(metric => {
                if (metric.includes('Rate') || metric.includes('%') || metric.includes('Match')) {
                    row[metric] = (Math.random() * 100).toFixed(2) + '%';
                } else if (metric.includes('Cost')) {
                    row[metric] = '₹' + (Math.random() * 5000 + 100).toFixed(2);
                } else if (metric.includes('Latency')) {
                    row[metric] = (Math.random() * 2 + 0.5).toFixed(2) + 's';
                } else if (metric.includes('Time')) {
                    row[metric] = Math.floor(Math.random() * 60 + 5) + 's';
                } else {
                    row[metric] = Math.floor(Math.random() * 10000 + 500);
                }
            });
            data.push(row);
        }
        return data;
    };

    const downloadFile = (content: string, filename: string, type: string) => {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleGenerate = () => {
        if (selectedMetrics.length === 0) {
            alert("Please select at least one metric to generate a report.");
            return;
        }

        const data = generateDummyData();
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0,19);
        const filename = `RCS_Report_${selectedReportType}_${timestamp}`;

        if (exportFormat === 'json') {
            downloadFile(JSON.stringify(data, null, 2), `${filename}.json`, 'application/json');
        } else if (exportFormat === 'csv' || exportFormat === 'excel') {
            // Simple CSV generation (Excel can open .csv)
            const headers = Object.keys(data[0]);
            const csvRows = [
                headers.join(','),
                ...data.map(row => headers.map(header => `"${row[header]}"`).join(','))
            ];
            // Use .csv extension for both as it's the most compatible text-based format
            downloadFile(csvRows.join('\n'), `${filename}.csv`, 'text/csv');
        } else if (exportFormat === 'pdf') {
             // Mock PDF content (Plain text summary)
             const textContent = `SETU RCS ANALYTICS REPORT\nGenerated On: ${new Date().toLocaleString()}\nReport Type: ${selectedReportType}\n\n--- SUMMARY DATA ---\n\n` + 
                data.map(row => Object.entries(row).map(([k,v]) => `${k}: ${v}`).join('\n')).join('\n\n------------------\n\n');
             downloadFile(textContent, `${filename}.txt`, 'text/plain');
             alert("Note: A text summary has been downloaded. In a production environment, a PDF binary would be generated.");
             return; // Skip the scheduled alert if we just showed this one
        }

        if (isScheduled) {
            alert(`Report downloaded successfully!\n\nAlso scheduled: ${scheduleFreq} at ${scheduleTime}\nRecipient: ${recipientEmail || 'Current User'}`);
        } else {
            alert(`Report downloaded successfully!`);
        }
    };

    return (
        <div className="bg-offWhite min-h-screen animate-fade-in pb-12">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-softPinkBorder">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Generate RCS Custom Report</h2>
                    <p className="text-gray-600 text-sm mt-1">Configure and download detailed performance analytics.</p>
                </div>
                <button onClick={onBack} className="text-gray-700 hover:text-charcoal flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-palePink transition-colors border border-transparent hover:border-softPinkBorder font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" /></svg>
                    Back to Dashboard
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* 1. Report Type */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-vibrantPink text-white text-xs">1</span>
                            Select Report Type
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {RCS_REPORT_TYPES.map(type => (
                                <div 
                                    key={type.id} 
                                    onClick={() => setSelectedReportType(type.id)} 
                                    className={`relative flex items-start p-4 border rounded-xl cursor-pointer transition-all duration-200 ${selectedReportType === type.id ? 'border-vibrantPink bg-vibrantPink/5 shadow-md ring-1 ring-vibrantPink' : 'border-gray-200 hover:border-vibrantPink/50 hover:bg-gray-50 bg-white'}`}
                                >
                                    <div className={`mt-1 h-5 w-5 rounded-full border flex items-center justify-center flex-shrink-0 ${selectedReportType === type.id ? 'border-vibrantPink bg-vibrantPink' : 'border-gray-400 bg-white'}`}>
                                        {selectedReportType === type.id && <div className="h-2 w-2 bg-white rounded-full"></div>}
                                    </div>
                                    <div className="ml-4">
                                        <span className={`block text-sm font-bold ${selectedReportType === type.id ? 'text-gray-900' : 'text-gray-700'}`}>{type.name}</span>
                                        <span className="block text-xs text-gray-500 mt-1 leading-relaxed">{type.description}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 2. Date Range */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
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
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Start Date</label>
                                    <input 
                                        type="date" 
                                        value={customStartDate} 
                                        onChange={e => setCustomStartDate(e.target.value)} 
                                        className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none bg-white text-gray-900" 
                                    />
                                </div>
                                <div className="flex-1 w-full">
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">End Date</label>
                                    <input 
                                        type="date" 
                                        value={customEndDate} 
                                        onChange={e => setCustomEndDate(e.target.value)} 
                                        className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none bg-white text-gray-900" 
                                    />
                                </div>
                            </div>
                        )}
                    </section>

                    {/* 3. Metrics */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-vibrantPink text-white text-xs">3</span>
                                Select Metrics
                            </h3>
                            <div className="flex gap-4 text-xs font-medium">
                                <button onClick={() => setSelectedMetrics(Object.values(RCS_METRICS).flat())} className="text-vibrantPink hover:text-darkMagenta hover:underline">Select All</button>
                                <span className="text-gray-300">|</span>
                                <button onClick={() => setSelectedMetrics([])} className="text-gray-500 hover:text-charcoal hover:underline">Clear Selection</button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Object.entries(RCS_METRICS).map(([category, metrics]) => (
                                <div key={category} className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
                                    <h4 className="text-xs font-extrabold text-gray-500 uppercase mb-3 border-b border-gray-200 pb-2 tracking-wide">{category}</h4>
                                    <div className="space-y-2">
                                        {metrics.map(metric => (
                                            <label key={metric} className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all duration-200 ${selectedMetrics.includes(metric) ? 'bg-vibrantPink/10 border-vibrantPink' : 'bg-white border-gray-200 hover:border-vibrantPink/50'}`}>
                                                <div className={`w-5 h-5 rounded border flex items-center justify-center mr-3 transition-colors ${selectedMetrics.includes(metric) ? 'bg-vibrantPink border-vibrantPink' : 'bg-white border-gray-300'}`}>
                                                    {selectedMetrics.includes(metric) && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                                                </div>
                                                <input type="checkbox" className="hidden" checked={selectedMetrics.includes(metric)} onChange={() => toggleMetric(metric)} />
                                                <span className={`text-sm font-medium ${selectedMetrics.includes(metric) ? 'text-gray-900' : 'text-gray-600'}`}>{metric}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-lg sticky top-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Report Summary</h3>
                        
                        <div className="space-y-4 text-sm border-b border-gray-100 pb-6 mb-6">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500 font-medium">Report Type</span>
                                <span className="font-bold text-gray-900 text-right max-w-[150px] truncate">{RCS_REPORT_TYPES.find(t => t.id === selectedReportType)?.name}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500 font-medium">Date Range</span>
                                <span className="font-bold text-gray-900 capitalize">{dateRange.replace(/_/g, ' ')}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500 font-medium">Selected Metrics</span>
                                <span className="font-bold text-vibrantPink bg-palePink px-2 py-0.5 rounded-full">{selectedMetrics.length}</span>
                            </div>
                        </div>

                        <div className="mb-6">
                             <label className="block text-xs font-bold text-gray-800 uppercase mb-2">Export Format</label>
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
                                     <span className="text-sm font-bold text-gray-900 group-hover:text-vibrantPink transition-colors">Schedule Report</span>
                                     <input type="checkbox" checked={isScheduled} onChange={e => setIsScheduled(e.target.checked)} className="accent-vibrantPink h-5 w-5 cursor-pointer" />
                                 </label>
                                
                                {isScheduled && (
                                    <div className="mt-4 space-y-3 animate-fade-in pt-3 border-t border-gray-100">
                                        <div>
                                            <label className="block text-xs font-bold text-gray-700 mb-1">Frequency</label>
                                            <select value={scheduleFreq} onChange={e => setScheduleFreq(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-900 focus:border-vibrantPink outline-none">
                                                <option>Daily</option><option>Weekly</option><option>Monthly</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-700 mb-1">Email To</label>
                                            <input 
                                                type="email" 
                                                placeholder="Enter recipient email" 
                                                value={recipientEmail} 
                                                onChange={e => setRecipientEmail(e.target.value)} 
                                                className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-900 placeholder-gray-400 focus:border-vibrantPink outline-none" 
                                            />
                                        </div>
                                    </div>
                                )}
                             </div>
                        </div>

                        <div className="mb-6">
                            <label className="block text-xs font-bold text-gray-800 uppercase mb-2">Save as Template (Optional)</label>
                            <input 
                                type="text" 
                                placeholder="e.g., Weekly Marketing Analysis" 
                                value={templateName} 
                                onChange={e => setTemplateName(e.target.value)} 
                                className="w-full p-3 border border-gray-300 rounded-lg text-sm bg-white text-gray-900 placeholder-gray-400 focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink/20 outline-none transition-shadow" 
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

// ==========================================
// MAIN ANALYTICS DASHBOARD
// ==========================================

// --- Mock Data ---
const REAL_TIME_METRICS = [
    { title: 'Total Sent', value: '1.2M', change: '+12.5%', changeType: 'increase' as const },
    { title: 'Delivery Rate', value: '98.2%', change: '+0.4%', changeType: 'increase' as const },
    { title: 'Read Rate', value: '65.4%', change: '+2.1%', changeType: 'increase' as const },
    { title: 'Engagement Rate', value: '12.8%', change: '-0.5%', changeType: 'decrease' as const },
];

const CARRIER_PERFORMANCE = [
    { name: 'Jio', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-100', delivery: 99.1, read: 70.2, ctr: 15.4, latency: '1.2s' },
    { name: 'Airtel', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', delivery: 97.5, read: 62.1, ctr: 11.8, latency: '1.8s' },
    { name: 'VI', color: 'text-red-800', bg: 'bg-red-50', border: 'border-red-100', delivery: 96.8, read: 58.5, ctr: 9.2, latency: '2.5s' },
    { name: 'BSNL', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100', delivery: 92.0, read: 45.0, ctr: 5.1, latency: '4.1s' },
];

const MESSAGE_TYPE_STATS = [
    { type: 'Rich Card', sent: '450k', viewRate: '68%', engagement: '12% CTR', topInteraction: 'CTA Button Click' },
    { type: 'Carousel', sent: '520k', viewRate: '72%', engagement: '45% Swipe', topInteraction: 'Card #2 View' },
    { type: 'Suggested Action', sent: '230k', viewRate: '60%', engagement: '18% Tap', topInteraction: 'Reply Chip "Yes"' },
];

const CAMPAIGN_COMPARISON = [
    { name: 'Diwali Sale Blast', sent: '250,000', delivery: '98.5%', read: '68%', ctr: '14.2%', cost: '₹1,50,000' },
    { name: 'KYC Reminder', sent: '15,000', delivery: '99.2%', read: '85%', ctr: '42.0%', cost: '₹5,250' },
    { name: 'New Feature Announce', sent: '100,000', delivery: '97.8%', read: '55%', ctr: '8.5%', cost: '₹60,000' },
];

const RcsAnalyticsPage: React.FC = () => {
    const [dateRange, setDateRange] = useState('Last 7 Days');
    const [showReportBuilder, setShowReportBuilder] = useState(false);

    if (showReportBuilder) {
        return <RcsReportBuilder onBack={() => setShowReportBuilder(false)} />;
    }

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">RCS Analytics & Reporting Dashboard</h2>
                    <p className="text-mediumGray mt-1">Real-time insights into rich messaging performance.</p>
                </div>
                <div className="flex items-center gap-3">
                    <select 
                        value={dateRange} 
                        onChange={(e) => setDateRange(e.target.value)} 
                        className="bg-offWhite border border-softPinkBorder rounded-lg px-4 py-2 text-sm font-medium text-charcoal focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none"
                    >
                        <option>Today</option>
                        <option>Yesterday</option>
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>This Month</option>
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

            {/* Real-Time Metrics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {REAL_TIME_METRICS.map((stat, i) => (
                    <StatCard key={i} stat={stat} />
                ))}
            </section>

            {/* Carrier Performance Grid */}
            <section>
                <h3 className="text-lg font-bold text-charcoal mb-4 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-vibrantPink" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" /></svg>
                    Carrier-Specific Performance
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {CARRIER_PERFORMANCE.map((carrier) => (
                        <div key={carrier.name} className={`p-5 rounded-xl border ${carrier.border} ${carrier.bg} shadow-subtle transition-transform hover:-translate-y-1`}>
                            <h4 className={`font-bold text-lg ${carrier.color} mb-3 border-b ${carrier.border} pb-2`}>{carrier.name}</h4>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between items-center"><span className="text-gray-600">Delivery</span><span className="font-bold text-charcoal">{carrier.delivery}%</span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-600">Read Rate</span><span className="font-bold text-charcoal">{carrier.read}%</span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-600">CTR</span><span className="font-bold text-charcoal">{carrier.ctr}%</span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-600">Latency</span><span className="font-mono text-gray-500">{carrier.latency}</span></div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Engagement Funnel */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <h3 className="font-bold text-charcoal mb-6">Engagement Funnel Analysis</h3>
                    <div className="space-y-4">
                        <div className="relative">
                            <div className="flex justify-between text-sm mb-1 font-semibold text-charcoal"><span>Sent</span><span>1,200,000 (100%)</span></div>
                            <div className="w-full bg-blue-100 rounded h-8 overflow-hidden relative">
                                <div className="absolute top-0 left-0 h-full bg-blue-500 opacity-20 w-full"></div>
                            </div>
                        </div>
                        
                        <div className="relative">
                            <div className="flex justify-between text-sm mb-1 font-semibold text-charcoal"><span>Delivered</span><span>1,178,400 (98.2%)</span></div>
                            <div className="w-full bg-gray-100 rounded h-8 overflow-hidden relative">
                                <div className="absolute top-0 left-0 h-full bg-blue-600 opacity-40" style={{width: '98.2%'}}></div>
                            </div>
                            <div className="text-xs text-red-500 text-right mt-0.5">1.8% Failed</div>
                        </div>

                        <div className="relative">
                            <div className="flex justify-between text-sm mb-1 font-semibold text-charcoal"><span>Read</span><span>784,800 (65.4%)</span></div>
                            <div className="w-full bg-gray-100 rounded h-8 overflow-hidden relative">
                                <div className="absolute top-0 left-0 h-full bg-blue-700 opacity-60" style={{width: '65.4%'}}></div>
                            </div>
                            <div className="text-xs text-mediumGray text-right mt-0.5">34.6% Unread</div>
                        </div>

                        <div className="relative">
                            <div className="flex justify-between text-sm mb-1 font-semibold text-charcoal"><span>Interacted</span><span>153,600 (12.8%)</span></div>
                            <div className="w-full bg-gray-100 rounded h-8 overflow-hidden relative">
                                <div className="absolute top-0 left-0 h-full bg-vibrantPink opacity-80" style={{width: '12.8%'}}></div>
                            </div>
                            <div className="text-xs text-mediumGray text-right mt-0.5">Low Engagement</div>
                        </div>
                    </div>
                </div>

                {/* Message Type Analytics */}
                <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <h3 className="font-bold text-charcoal mb-4">Performance by Message Type</h3>
                    <div className="space-y-6">
                        {MESSAGE_TYPE_STATS.map((stat, idx) => (
                            <div key={idx} className="border-b border-veryLightPink last:border-0 pb-4 last:pb-0">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-semibold text-charcoal text-sm">{stat.type}</span>
                                    <span className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-600">{stat.sent} Sent</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="bg-softCream p-2 rounded">
                                        <div className="text-mediumGray">View Rate</div>
                                        <div className="font-bold text-blue-600">{stat.viewRate}</div>
                                    </div>
                                    <div className="bg-softCream p-2 rounded">
                                        <div className="text-mediumGray">Engagement</div>
                                        <div className="font-bold text-vibrantPink">{stat.engagement}</div>
                                    </div>
                                </div>
                                <div className="mt-2 text-xs text-mediumGray flex items-center gap-1">
                                    <span>🏆 Top Action:</span>
                                    <span className="font-medium text-charcoal">{stat.topInteraction}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Campaign Comparison Table */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="font-bold text-charcoal mb-4">Recent Campaign Performance</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-palePink text-charcoal text-xs uppercase">
                            <tr>
                                <th className="p-3">Campaign Name</th>
                                <th className="p-3 text-right">Sent</th>
                                <th className="p-3 text-right">Delivery</th>
                                <th className="p-3 text-right">Read</th>
                                <th className="p-3 text-right">CTR</th>
                                <th className="p-3 text-right">Cost</th>
                                <th className="p-3 text-center">Trend</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-veryLightPink">
                            {CAMPAIGN_COMPARISON.map((camp, idx) => (
                                <tr key={idx} className="hover:bg-softCream transition-colors">
                                    <td className="p-3 font-medium text-charcoal">{camp.name}</td>
                                    <td className="p-3 text-right font-mono text-mediumGray">{camp.sent}</td>
                                    <td className="p-3 text-right font-mono text-green-600 font-semibold">{camp.delivery}</td>
                                    <td className="p-3 text-right font-mono text-blue-600">{camp.read}</td>
                                    <td className="p-3 text-right font-mono text-vibrantPink font-bold">{camp.ctr}</td>
                                    <td className="p-3 text-right font-mono text-charcoal">{camp.cost}</td>
                                    <td className="p-3 text-center">
                                        {parseFloat(camp.ctr) > 10 ? 
                                            <span className="text-freshGreen">↗️ High</span> : 
                                            <span className="text-mediumGray">→ Stable</span>
                                        }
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

export default RcsAnalyticsPage;
