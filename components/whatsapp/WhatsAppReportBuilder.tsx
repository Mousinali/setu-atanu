
import React, { useState, useEffect } from 'react';

interface WhatsAppReportBuilderProps {
    onBack: () => void;
}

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

const WhatsAppReportBuilder: React.FC<WhatsAppReportBuilderProps> = ({ onBack }) => {
    // --- STATE MANAGEMENT ---
    const [selectedReportType, setSelectedReportType] = useState('conversation_summary');
    
    // Date States
    const [dateRange, setDateRange] = useState('last_7_days');
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');

    // Metrics State
    const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);

    // Export State
    const [exportFormat, setExportFormat] = useState('excel');

    // Scheduling States
    const [isScheduled, setIsScheduled] = useState(false);
    const [scheduleFreq, setScheduleFreq] = useState('Daily');
    const [scheduleTime, setScheduleTime] = useState('09:00');
    const [recipientEmail, setRecipientEmail] = useState('');

    // Template State
    const [templateName, setTemplateName] = useState('');

    // --- EFFECTS ---

    // Auto-select relevant metrics based on report type for better UX
    useEffect(() => {
        let newMetrics: string[] = [];
        switch (selectedReportType) {
            case 'conversation_summary':
                newMetrics = [...METRICS.conversation, 'Total Cost'];
                break;
            case 'template_performance':
                newMetrics = [...METRICS.message, ...METRICS.engagement];
                break;
            case 'quality_rating':
                newMetrics = METRICS.quality;
                break;
            case 'agent_performance':
                newMetrics = METRICS.engagement;
                break;
            case 'cost_billing':
                newMetrics = METRICS.cost;
                break;
            case 'custom':
                newMetrics = []; // Let user choose
                break;
            default:
                newMetrics = [...METRICS.conversation];
        }
        setSelectedMetrics(newMetrics);
    }, [selectedReportType]);

    // --- HANDLERS ---

    const toggleMetric = (metric: string) => {
        setSelectedMetrics(prev => 
            prev.includes(metric) ? prev.filter(m => m !== metric) : [...prev, metric]
        );
    };

    const handleGenerate = () => {
        const reportConfig = {
            type: selectedReportType,
            dateRange: dateRange === 'custom' ? { start: customStartDate, end: customEndDate } : dateRange,
            metrics: selectedMetrics,
            format: exportFormat,
            schedule: isScheduled ? { frequency: scheduleFreq, time: scheduleTime, email: recipientEmail } : null,
            saveAsTemplate: templateName
        };

        console.log("Generating Report with Config:", reportConfig);
        
        // Feedback to user
        alert(`Generating ${REPORT_TYPES.find(r => r.id === selectedReportType)?.name}...\nFormat: ${exportFormat.toUpperCase()}\n${isScheduled ? 'Scheduled: Yes' : 'One-time download'}`);
    };

    return (
        <div className="bg-offWhite min-h-screen animate-fade-in p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-softPinkBorder">
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">Generate Custom Report</h2>
                    <p className="text-mediumGray text-sm">Create detailed reports based on Meta's 2025 analytics standards.</p>
                </div>
                <button onClick={onBack} className="text-mediumGray hover:text-charcoal flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-palePink transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" /></svg>
                    Back to Analytics
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Configuration */}
                <div className="lg:col-span-2 space-y-8">
                    
                    {/* 1. Report Type Selection */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                        <h3 className="text-lg font-bold text-charcoal mb-4">1. Select Report Type</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {REPORT_TYPES.map(type => (
                                <div 
                                    key={type.id} 
                                    onClick={() => setSelectedReportType(type.id)}
                                    className={`flex items-start p-3 border rounded-lg cursor-pointer transition-all ${selectedReportType === type.id ? 'border-vibrantPink bg-palePink shadow-sm ring-1 ring-vibrantPink' : 'border-gray-200 hover:bg-softCream'}`}
                                >
                                    <div className={`mt-1 h-4 w-4 rounded-full border flex items-center justify-center flex-shrink-0 ${selectedReportType === type.id ? 'border-vibrantPink' : 'border-gray-400'}`}>
                                        {selectedReportType === type.id && <div className="h-2 w-2 bg-vibrantPink rounded-full"></div>}
                                    </div>
                                    <div className="ml-3">
                                        <span className={`block text-sm font-semibold ${selectedReportType === type.id ? 'text-darkMagenta' : 'text-charcoal'}`}>{type.name}</span>
                                        <span className="block text-xs text-mediumGray mt-0.5">{type.description}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 2. Date Range Selection */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                        <h3 className="text-lg font-bold text-charcoal mb-4">2. Select Date Range</h3>
                        <div className="flex flex-wrap gap-3 mb-4">
                            {['today', 'yesterday', 'last_7_days', 'last_30_days', 'this_month', 'custom'].map(range => (
                                <button
                                    key={range}
                                    onClick={() => setDateRange(range)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${dateRange === range ? 'bg-charcoal text-white border-charcoal shadow-md' : 'bg-white text-charcoal border-gray-300 hover:bg-gray-50'}`}
                                >
                                    {range.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                </button>
                            ))}
                        </div>
                        {dateRange === 'custom' && (
                            <div className="flex gap-4 items-center p-4 bg-softCream rounded-lg border border-dashed border-mediumGray/30 animate-fade-in">
                                <div className="flex-1">
                                    <label className="block text-xs font-bold text-mediumGray mb-1">From Date</label>
                                    <input 
                                        type="date" 
                                        value={customStartDate} 
                                        onChange={e => setCustomStartDate(e.target.value)} 
                                        className="w-full border border-gray-300 rounded p-2 text-sm bg-white focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none" 
                                    />
                                </div>
                                <span className="text-mediumGray font-bold pt-4">to</span>
                                <div className="flex-1">
                                    <label className="block text-xs font-bold text-mediumGray mb-1">To Date</label>
                                    <input 
                                        type="date" 
                                        value={customEndDate} 
                                        onChange={e => setCustomEndDate(e.target.value)} 
                                        className="w-full border border-gray-300 rounded p-2 text-sm bg-white focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none" 
                                    />
                                </div>
                            </div>
                        )}
                    </section>

                    {/* 3. Metric Selection (Fully Interactive) */}
                    <section className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm animate-fade-in">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-charcoal">3. Select Metrics</h3>
                            <div className="flex gap-2 text-xs">
                                <button onClick={() => setSelectedMetrics(Object.values(METRICS).flat())} className="text-vibrantPink hover:underline font-semibold">Select All</button>
                                <span className="text-gray-300">|</span>
                                <button onClick={() => setSelectedMetrics([])} className="text-mediumGray hover:underline font-semibold">Clear</button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Object.entries(METRICS).map(([category, metrics]) => (
                                <div key={category} className="bg-softCream/30 p-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                                    <h4 className="text-xs font-bold text-charcoal uppercase mb-3 border-b border-gray-200 pb-2 tracking-wide">{category} Metrics</h4>
                                    <div className="space-y-2">
                                        {metrics.map(metric => {
                                            const isSelected = selectedMetrics.includes(metric);
                                            return (
                                                <label key={metric} className={`flex items-center cursor-pointer p-2 rounded transition-colors ${isSelected ? 'bg-palePink/50' : 'hover:bg-softCream'}`}>
                                                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${isSelected ? 'bg-vibrantPink border-vibrantPink' : 'bg-white border-gray-300'}`}>
                                                        {isSelected && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                                                    </div>
                                                    <input 
                                                        type="checkbox" 
                                                        className="hidden"
                                                        checked={isSelected}
                                                        onChange={() => toggleMetric(metric)}
                                                    />
                                                    <span className={`ml-2 text-sm ${isSelected ? 'text-charcoal font-semibold' : 'text-mediumGray'}`}>{metric}</span>
                                                </label>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Column: Summary & Actions */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-lg sticky top-6">
                        <h3 className="text-lg font-bold text-charcoal mb-4">Report Summary</h3>
                        <div className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
                            <div className="flex justify-between items-center">
                                <span className="text-mediumGray">Type:</span>
                                <span className="font-semibold text-charcoal text-right max-w-[150px] truncate">{REPORT_TYPES.find(t => t.id === selectedReportType)?.name}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-mediumGray">Date Range:</span>
                                <span className="font-semibold text-charcoal capitalize">{dateRange.replace(/_/g, ' ')}</span>
                            </div>
                             <div className="flex justify-between items-center">
                                <span className="text-mediumGray">Metrics:</span>
                                <span className="font-semibold text-vibrantPink">{selectedMetrics.length} selected</span>
                            </div>
                        </div>

                        <div className="mb-6">
                             <label className="block text-sm font-medium text-charcoal mb-2">Export Format</label>
                             <div className="grid grid-cols-4 gap-2">
                                {['excel', 'csv', 'pdf', 'json'].map(format => (
                                    <button
                                        key={format}
                                        onClick={() => setExportFormat(format)}
                                        className={`py-2 text-[10px] font-bold uppercase rounded-md border transition-all ${exportFormat === format ? 'bg-charcoal text-white border-charcoal shadow-md' : 'bg-white text-mediumGray border-gray-200 hover:border-gray-400'}`}
                                    >
                                        {format}
                                    </button>
                                ))}
                             </div>
                        </div>

                        {/* Scheduling Toggle */}
                        <div className="mb-6">
                             <div className={`p-3 border rounded-lg transition-all ${isScheduled ? 'border-vibrantPink bg-palePink/20 shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}>
                                 <label className="flex items-center justify-between cursor-pointer">
                                    <div>
                                        <span className="block text-sm font-bold text-charcoal">Schedule Report</span>
                                        <span className="block text-xs text-mediumGray">Receive recurring updates</span>
                                    </div>
                                    <div className="relative">
                                        <input type="checkbox" className="sr-only peer" checked={isScheduled} onChange={e => setIsScheduled(e.target.checked)} />
                                        <div className="w-10 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-vibrantPink"></div>
                                    </div>
                                </label>
                                
                                {isScheduled && (
                                    <div className="mt-4 space-y-3 animate-fade-in pt-3 border-t border-softPinkBorder/50">
                                        <div className="flex gap-2">
                                            <div className="flex-1">
                                                <label className="block text-[10px] font-bold text-mediumGray mb-1">Frequency</label>
                                                <select value={scheduleFreq} onChange={e => setScheduleFreq(e.target.value)} className="w-full p-2 border border-gray-300 rounded bg-white text-xs focus:border-vibrantPink outline-none">
                                                    <option>Daily</option><option>Weekly</option><option>Monthly</option>
                                                </select>
                                            </div>
                                            <div className="w-1/3">
                                                <label className="block text-[10px] font-bold text-mediumGray mb-1">Time</label>
                                                <input type="time" value={scheduleTime} onChange={e => setScheduleTime(e.target.value)} className="w-full p-1.5 border border-gray-300 rounded bg-white text-xs focus:border-vibrantPink outline-none h-[34px]" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-bold text-mediumGray mb-1">Recipient Email</label>
                                            <input 
                                                type="email" 
                                                placeholder="name@company.com" 
                                                value={recipientEmail} 
                                                onChange={e => setRecipientEmail(e.target.value)}
                                                className="w-full p-2 border border-gray-300 rounded bg-white text-xs focus:border-vibrantPink outline-none" 
                                            />
                                        </div>
                                    </div>
                                )}
                             </div>
                        </div>

                        {/* Save Template */}
                         <div className="mb-6">
                            <label className="block text-xs font-bold text-mediumGray mb-1 uppercase">Save Template (Optional)</label>
                            <input 
                                type="text" 
                                placeholder="e.g., Weekly Marketing Report" 
                                value={templateName}
                                onChange={e => setTemplateName(e.target.value)}
                                className="w-full p-2.5 border border-gray-300 rounded text-sm focus:border-vibrantPink outline-none bg-offWhite focus:bg-white transition-colors"
                            />
                        </div>

                        <button onClick={handleGenerate} className="w-full bg-vibrantPink hover:bg-darkMagenta text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 transform active:scale-[0.99]">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4-4m0 0L8 8m4-4v12" /></svg>
                            Generate & Download
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhatsAppReportBuilder;
