
import React, { useState, useEffect } from 'react';
import StatCard from '../StatCard';

// ==========================================
// CONFIGURATION: VOICE REPORT TYPES & METRICS
// ==========================================

const VOICE_REPORT_TYPES = [
    { id: 'campaign_summary', name: 'Campaign Performance', description: 'Aggregate stats: Answer rates, duration, and cost per campaign.' },
    { id: 'cdr_detailed', name: 'Call Detail Records (CDR)', description: 'Row-level data for every call attempted (Success, Busy, Failed).' },
    { id: 'ivr_analysis', name: 'IVR Interaction Analysis', description: 'Deep dive into DTMF key presses and user journey drop-offs.' },
    { id: 'failure_analysis', name: 'Disconnect Cause Analysis', description: 'Breakdown of failures: Network congestion, user busy, invalid numbers.' },
    { id: 'custom', name: 'Custom Report Builder', description: 'Build a flexible report with specific metrics and filters.' },
];

const VOICE_METRICS = {
    traffic: ['Total Calls Dialed', 'Calls Answered', 'No Answer', 'User Busy', 'Network Failed', 'DND Blocked'],
    performance: ['Answer Seizure Rate (ASR %)', 'Avg Call Duration (ACD)', 'Total Minutes Consumed', 'Unique Recipients'],
    ivr: ['DTMF Input Count', 'No Input Rate', 'Invalid Input Rate', 'Menu Level Drop-offs'],
    cost: ['Total Cost', 'Cost per Connected Call', 'Pulse Breakdown (15s/30s/60s)'],
};

// ==========================================
// INTERNAL COMPONENT: VOICE REPORT BUILDER
// ==========================================

const VoiceReportBuilder: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedReportType, setSelectedReportType] = useState('campaign_summary');
    const [dateRange, setDateRange] = useState('last_7_days');
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');
    const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
    const [exportFormat, setExportFormat] = useState('csv');
    const [isScheduled, setIsScheduled] = useState(false);
    const [scheduleFreq, setScheduleFreq] = useState('Daily');
    const [scheduleTime, setScheduleTime] = useState('09:00');
    const [recipientEmail, setRecipientEmail] = useState('');
    const [templateName, setTemplateName] = useState('');

    // Auto-select metrics based on report type
    useEffect(() => {
        let newMetrics: string[] = [];
        switch (selectedReportType) {
            case 'campaign_summary': newMetrics = ['Total Calls Dialed', 'Calls Answered', 'Answer Seizure Rate (ASR %)', 'Total Cost']; break;
            case 'cdr_detailed': newMetrics = ['Total Calls Dialed', 'Calls Answered', 'Avg Call Duration (ACD)', 'DTMF Input Count']; break;
            case 'ivr_analysis': newMetrics = [...VOICE_METRICS.ivr, 'Avg Call Duration (ACD)']; break;
            case 'failure_analysis': newMetrics = ['Total Calls Dialed', 'Network Failed', 'No Answer', 'User Busy', 'DND Blocked']; break;
            case 'custom': newMetrics = []; break;
            default: newMetrics = [...VOICE_METRICS.traffic];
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
        alert(`Generating ${VOICE_REPORT_TYPES.find(r => r.id === selectedReportType)?.name}...\nFormat: ${exportFormat.toUpperCase()}\n${isScheduled ? 'Scheduled: Yes' : 'One-time download'}`);
    };

    return (
        <div className="bg-offWhite min-h-screen animate-fade-in pb-12">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-softPinkBorder">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Generate Voice/OBD Report</h2>
                    <p className="text-gray-600 text-sm mt-1">Detailed call analytics, IVR responses, and billing reports.</p>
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
                            {VOICE_REPORT_TYPES.map(type => (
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
                                <button onClick={() => setSelectedMetrics(Object.values(VOICE_METRICS).flat())} className="text-vibrantPink hover:text-darkMagenta hover:underline">Select All</button>
                                <span className="text-gray-300">|</span>
                                <button onClick={() => setSelectedMetrics([])} className="text-gray-500 hover:text-charcoal hover:underline">Clear Selection</button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Object.entries(VOICE_METRICS).map(([category, metrics]) => (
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
                                <span className="font-bold text-gray-900 text-right max-w-[150px] truncate">{VOICE_REPORT_TYPES.find(t => t.id === selectedReportType)?.name}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500 font-medium">Date Range</span>
                                <span className="font-bold text-gray-900 capitalize">{dateRange.replace(/_/g, ' ')}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500 font-medium">Metrics</span>
                                <span className="font-bold text-vibrantPink bg-palePink px-2 py-0.5 rounded-full">{selectedMetrics.length} selected</span>
                            </div>
                        </div>

                        <div className="mb-6">
                             <label className="block text-xs font-bold text-gray-800 uppercase mb-2">Export Format</label>
                             <div className="grid grid-cols-4 gap-2">
                                {['csv', 'excel', 'pdf', 'json'].map(fmt => (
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
                                placeholder="e.g., Weekly IVR Analysis" 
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

const mockCallLogs = [
    { id: 'c1', recipient: '+91 98765 43210', status: 'Answered', duration: '45s', dtmf: '1', date: '2024-07-22 10:30 AM' },
    { id: 'c2', recipient: '+91 99887 76655', status: 'No Answer', duration: '0s', dtmf: '-', date: '2024-07-22 10:31 AM' },
    { id: 'c3', recipient: '+91 88776 65544', status: 'Answered', duration: '12s', dtmf: '2', date: '2024-07-22 10:32 AM' },
    { id: 'c4', recipient: '+91 77665 54433', status: 'Busy', duration: '0s', dtmf: '-', date: '2024-07-22 10:35 AM' },
    { id: 'c5', recipient: '+91 88990 01122', status: 'Failed', duration: '0s', dtmf: '-', date: '2024-07-22 10:40 AM' },
    { id: 'c6', recipient: '+91 90000 11111', status: 'Answered', duration: '1m 20s', dtmf: '9', date: '2024-07-22 10:42 AM' },
];

const VoiceAnalyticsPage: React.FC = () => {
    const [dateRange, setDateRange] = useState('Last 24 Hours');
    const [showReportBuilder, setShowReportBuilder] = useState(false);

    if (showReportBuilder) {
        return <VoiceReportBuilder onBack={() => setShowReportBuilder(false)} />;
    }

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-softPinkBorder pb-6">
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">Voice Analytics Dashboard</h2>
                    <p className="text-gray-600 mt-1 font-medium">Real-time monitoring of OBD campaigns and IVR interactions.</p>
                </div>
                <div className="flex items-center gap-3">
                    <select 
                        value={dateRange} 
                        onChange={(e) => setDateRange(e.target.value)} 
                        className="bg-white border border-softPinkBorder rounded-lg px-4 py-2 text-sm font-medium text-charcoal focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none"
                    >
                        <option>Last 24 Hours</option>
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

            {/* Top Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard stat={{ title: 'Total Calls Dialed', value: '1,250', change: '+12%', changeType: 'increase', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg> } as any} />
                <StatCard stat={{ title: 'Answer Rate (ASR)', value: '64.5%', change: '+2.1%', changeType: 'increase', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> } as any} />
                <StatCard stat={{ title: 'Avg Duration (ACD)', value: '28s', change: '-5s', changeType: 'decrease', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> } as any} />
                <StatCard stat={{ title: 'Total Cost', value: '₹880', change: '', changeType: 'increase', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> } as any} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Call Status Chart */}
                <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle flex flex-col">
                    <h3 className="font-bold text-charcoal mb-4 flex items-center gap-2">
                        <span className="w-2 h-6 bg-vibrantPink rounded-full"></span>
                        Call Status Distribution
                    </h3>
                    <div className="space-y-4 flex-grow">
                        <div className="p-3 bg-softCream rounded-lg border border-gray-100">
                            <div className="flex justify-between text-xs mb-2 text-gray-700 font-semibold"><span>Answered (64.5%)</span><span className="font-bold text-freshGreen">806 calls</span></div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-freshGreen h-2.5 rounded-full" style={{ width: '64.5%' }}></div></div>
                        </div>
                        <div className="p-3 bg-softCream rounded-lg border border-gray-100">
                            <div className="flex justify-between text-xs mb-2 text-gray-700 font-semibold"><span>No Answer (20%)</span><span className="font-bold text-warmAmber">250 calls</span></div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-warmAmber h-2.5 rounded-full" style={{ width: '20%' }}></div></div>
                        </div>
                        <div className="p-3 bg-softCream rounded-lg border border-gray-100">
                            <div className="flex justify-between text-xs mb-2 text-gray-700 font-semibold"><span>Busy/Failed (15.5%)</span><span className="font-bold text-softRed">194 calls</span></div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-softRed h-2.5 rounded-full" style={{ width: '15.5%' }}></div></div>
                        </div>
                    </div>
                </div>

                {/* DTMF Analysis */}
                <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle flex flex-col">
                    <h3 className="font-bold text-charcoal mb-4 flex items-center gap-2">
                        <span className="w-2 h-6 bg-blue-500 rounded-full"></span>
                        IVR / DTMF Response Analysis
                    </h3>
                    <div className="grid grid-cols-3 gap-4 text-center h-full">
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 flex flex-col justify-center transition-transform hover:scale-105">
                            <p className="text-3xl font-extrabold text-blue-700 mb-1">450</p>
                            <p className="text-xs text-blue-900 font-bold uppercase tracking-wide">Press 1</p>
                            <span className="text-[10px] text-blue-500 mt-1">(Interested)</span>
                        </div>
                        <div className="p-4 bg-orange-50 rounded-lg border border-orange-100 flex flex-col justify-center transition-transform hover:scale-105">
                            <p className="text-3xl font-extrabold text-orange-700 mb-1">120</p>
                            <p className="text-xs text-orange-900 font-bold uppercase tracking-wide">Press 2</p>
                            <span className="text-[10px] text-orange-500 mt-1">(Callback)</span>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex flex-col justify-center transition-transform hover:scale-105">
                            <p className="text-3xl font-extrabold text-gray-700 mb-1">236</p>
                            <p className="text-xs text-gray-900 font-bold uppercase tracking-wide">No Input</p>
                            <span className="text-[10px] text-gray-500 mt-1">(Drop-off)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Call Logs */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-charcoal flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-mediumGray" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                        Recent Call Logs
                    </h3>
                    <button className="text-vibrantPink text-sm font-semibold hover:underline">View All Logs</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead className="bg-palePink text-charcoal text-xs uppercase font-bold tracking-wider">
                            <tr>
                                <th className="p-4 rounded-tl-lg">Time</th>
                                <th className="p-4">Recipient</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Duration</th>
                                <th className="p-4">DTMF Input</th>
                                <th className="p-4 rounded-tr-lg text-right">Recording</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-veryLightPink text-gray-800">
                            {mockCallLogs.map(call => (
                                <tr key={call.id} className="hover:bg-softCream transition-colors group">
                                    <td className="p-4 text-gray-600 font-medium">{call.date}</td>
                                    <td className="p-4 font-mono font-semibold text-charcoal">{call.recipient}</td>
                                    <td className="p-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                                            call.status === 'Answered' ? 'bg-green-50 text-green-700 border-green-200' : 
                                            call.status === 'Failed' ? 'bg-red-50 text-red-700 border-red-200' : 
                                            'bg-amber-50 text-amber-700 border-amber-200'
                                        }`}>
                                            {call.status}
                                        </span>
                                    </td>
                                    <td className="p-4 font-mono font-medium">{call.duration}</td>
                                    <td className="p-4">
                                        <span className={`font-bold ${call.dtmf !== '-' ? 'text-blue-600 bg-blue-50 px-2 py-0.5 rounded' : 'text-gray-400'}`}>
                                            {call.dtmf}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        {call.status === 'Answered' ? (
                                            <button className="text-vibrantPink hover:bg-palePink p-2 rounded-full transition-colors group-hover:scale-110" title="Play Recording">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                                            </button>
                                        ) : (
                                            <span className="text-gray-300 text-xs italic">No Rec</span>
                                        )}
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

export default VoiceAnalyticsPage;
