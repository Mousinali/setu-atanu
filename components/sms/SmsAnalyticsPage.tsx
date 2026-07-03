

import React, { useState, useMemo } from 'react';
import StatCard from '../StatCard';
import { SmsDeliveryLog, DeliveryStatus, MessageType } from '../../types';
import { SMS_ERROR_CODES } from '../../constants/smsErrorCodes';

// --- Mock Data based on new detailed schema ---
const mockDeliveryLogs: SmsDeliveryLog[] = [
    { id: 'msg_1', campaignId: 'sms-1', campaignName: 'Diwali Flash Sale', recipient: '+91-*****1234', senderId: 'SETUIN', templateId: '12345', sendTimestamp: '2024-07-20 10:00:01', deliveryTimestamp: '2024-07-20 10:00:04', status: DeliveryStatus.Delivered, failureCode: null, operator: 'Jio', geoLocation: 'Maharashtra', messageType: MessageType.Promotional, cost: 0.50, clicked: true, userReply: 'STOP' },
    { id: 'msg_2', campaignId: 'sms-1', campaignName: 'Diwali Flash Sale', recipient: '+91-*****5678', senderId: 'SETUIN', templateId: '12345', sendTimestamp: '2024-07-20 10:00:02', deliveryTimestamp: null, status: DeliveryStatus.Failed, failureCode: 27, operator: 'Airtel', geoLocation: 'Delhi', messageType: MessageType.Promotional, cost: 0.50, clicked: false, userReply: null },
    { id: 'msg_3', campaignId: 'sms-4', campaignName: 'Monsoon Offer', recipient: '+91-*****9012', senderId: 'OFFERS', templateId: '12346', sendTimestamp: '2024-07-15 12:30:10', deliveryTimestamp: '2024-07-15 12:30:12', status: DeliveryStatus.Delivered, failureCode: null, operator: 'VI', geoLocation: 'Karnataka', messageType: MessageType.Promotional, cost: 0.52, clicked: false, userReply: null },
    { id: 'msg_4', campaignId: 'sms-7', campaignName: 'App Update Notification', recipient: '+91-*****3456', senderId: 'ALERTS', templateId: '12347', sendTimestamp: '2024-06-20 15:00:00', deliveryTimestamp: '2024-06-20 15:00:15', status: DeliveryStatus.Delivered, failureCode: null, operator: 'Jio', geoLocation: 'Tamil Nadu', messageType: MessageType.Transactional, cost: 0.48, clicked: false, userReply: null },
    { id: 'msg_5', campaignId: 'sms-1', campaignName: 'Diwali Flash Sale', recipient: '+91-*****7890', senderId: 'SETUIN', templateId: '12345', sendTimestamp: '2024-07-20 10:00:03', deliveryTimestamp: null, status: DeliveryStatus.Bounced, failureCode: 190, operator: 'Airtel', geoLocation: 'Maharashtra', messageType: MessageType.Promotional, cost: 0.50, clicked: false, userReply: null },
    { id: 'msg_6', campaignId: 'sms-otp', campaignName: 'Login OTP', recipient: '+91-*****1122', senderId: 'VERIFY', templateId: '1007...', sendTimestamp: '2024-07-21 11:05:00', deliveryTimestamp: '2024-07-21 11:05:02', status: DeliveryStatus.Delivered, failureCode: null, operator: 'SMARTPING', geoLocation: 'West Bengal', messageType: MessageType.OTP, cost: 0.45, clicked: false, userReply: null },
    { id: 'msg_7', campaignId: 'sms-4', campaignName: 'Monsoon Offer', recipient: '+91-*****2233', senderId: 'OFFERS', templateId: '12346', sendTimestamp: '2024-07-15 12:30:11', deliveryTimestamp: null, status: DeliveryStatus.Pending, failureCode: null, operator: 'BSNL', geoLocation: 'Uttar Pradesh', messageType: MessageType.Promotional, cost: 0.52, clicked: false, userReply: null },
    { id: 'msg_8', campaignId: 'sms-4', campaignName: 'Monsoon Offer', recipient: '+91-*****4455', senderId: 'OFFERS', templateId: '12346', sendTimestamp: '2024-07-15 12:30:12', deliveryTimestamp: '2024-07-15 12:30:13', status: DeliveryStatus.Delivered, failureCode: null, operator: 'SMARTPING', geoLocation: 'Gujarat', messageType: MessageType.Promotional, cost: 0.49, clicked: true, userReply: 'YES' },
    { id: 'msg_9', campaignId: 'sms-1', campaignName: 'Diwali Flash Sale', recipient: '+91-*****1111', senderId: 'SETUIN', templateId: '12345', sendTimestamp: '2024-07-20 10:00:05', deliveryTimestamp: null, status: DeliveryStatus.Failed, failureCode: 244, operator: 'Airtel', geoLocation: 'Delhi', messageType: MessageType.Promotional, cost: 0.50, clicked: false, userReply: null },
];


// --- START: Chart Components ---
const NoDataForChart: React.FC<{ title: string }> = ({ title }) => (
    <div className="bg-softCream p-4 rounded-lg border-2 border-dashed border-lightRose text-center h-64 flex flex-col justify-center">
        <p className="font-bold text-charcoal">{title}</p>
        <p className="text-sm text-mediumGray mt-2">No data available for the selected filters.</p>
    </div>
);

const SentVsDeliveredChart: React.FC<{ data: { date: string, sent: number, delivered: number }[] }> = ({ data }) => {
    if (!data || data.length === 0) return <NoDataForChart title="Sent vs. Delivered Over Time" />;
    
    const maxVal = Math.max(...data.map(d => d.sent), 1); // Avoid division by zero
    
    return (
        <div className="bg-softCream p-4 rounded-lg h-64 flex flex-col">
            <h4 className="font-bold text-charcoal mb-2 flex-shrink-0">Sent vs. Delivered Over Time</h4>
            <div className="flex-grow flex gap-2 items-end justify-around px-2">
                {data.slice(-10).map(item => ( // Show last 10 days for space
                    <div key={item.date} className="flex-1 flex flex-col items-center group relative">
                        <div className="flex h-full w-full items-end gap-1 justify-center">
                            <div className="w-1/2 bg-softBlue rounded-t-sm" style={{ height: `${(item.sent / maxVal) * 100}%` }}></div>
                            <div className="w-1/2 bg-freshGreen rounded-t-sm" style={{ height: `${(item.delivered / maxVal) * 100}%` }}></div>
                        </div>
                        <span className="text-xs text-mediumGray mt-1">{new Date(item.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
                        <div className="absolute bottom-8 hidden group-hover:block bg-charcoal text-offWhite text-xs rounded py-1 px-2 pointer-events-none">
                            Sent: {item.sent}<br/>Delivered: {item.delivered}
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex justify-center gap-4 text-xs mt-2">
                <div className="flex items-center gap-1"><span className="w-3 h-3 bg-softBlue rounded-sm"></span>Sent</div>
                <div className="flex items-center gap-1"><span className="w-3 h-3 bg-freshGreen rounded-sm"></span>Delivered</div>
            </div>
        </div>
    );
};

const HorizontalBarListChart: React.FC<{ title: string; data: { name: string; rate: number }[]; color: string }> = ({ title, data, color }) => {
    if (!data || data.length === 0) return <NoDataForChart title={title} />;

    return (
        <div className="bg-softCream p-4 rounded-lg h-64 flex flex-col">
            <h4 className="font-bold text-charcoal mb-2 flex-shrink-0">{title}</h4>
            <div className="space-y-3 overflow-y-auto pr-2 text-sm flex-grow">
                {data.map((item) => (
                    <div key={item.name}>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-mediumGray truncate" title={item.name}>{item.name}</span>
                            <span className="font-semibold text-charcoal flex-shrink-0 pl-2">{item.rate.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-palePink rounded-full h-2.5">
                            <div className={`${color} h-2.5 rounded-full`} style={{ width: `${item.rate}%` }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
// --- END: Chart Components ---

interface ReportFilters {
    startDate: string;
    endDate: string;
    selectedCampaign: string;
    selectedOperator: string;
    selectedMessageType: string;
    searchTerm: string;
}

const SmsAnalyticsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('trends');
    const [currentPage, setCurrentPage] = useState(1);
    const rowsPerPage = 10;
    
    const [filterCriteria, setFilterCriteria] = useState<Omit<ReportFilters, 'searchTerm'>>({
        startDate: '2024-01-01',
        endDate: new Date().toISOString().split('T')[0],
        selectedCampaign: 'All Campaigns',
        selectedOperator: 'All Operators',
        selectedMessageType: 'All',
    });
    const [searchTerm, setSearchTerm] = useState('');
    
    const [appliedFilters, setAppliedFilters] = useState<ReportFilters | null>(null);
    
    const campaignNames = useMemo(() => {
        const names = new Set(mockDeliveryLogs.map(log => log.campaignName));
        return ['All Campaigns', ...Array.from(names)];
    }, []);

    const operators = ['All Operators', 'SMARTPING', 'Jio', 'Airtel', 'VI', 'BSNL'];

    const handleFilterChange = (field: keyof typeof filterCriteria, value: string) => {
        setFilterCriteria(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        setAppliedFilters({ ...filterCriteria, searchTerm });
        setCurrentPage(1);
    };

    const filteredLogs = useMemo(() => {
        if (!appliedFilters) return [];
        
        return mockDeliveryLogs
            .filter(log => {
                const logDate = new Date(log.sendTimestamp.split(' ')[0]);
                return logDate >= new Date(appliedFilters.startDate) && logDate <= new Date(appliedFilters.endDate);
            })
            .filter(log => appliedFilters.selectedCampaign === 'All Campaigns' || log.campaignName === appliedFilters.selectedCampaign)
            .filter(log => appliedFilters.selectedOperator === 'All Operators' || log.operator === appliedFilters.selectedOperator)
            .filter(log => appliedFilters.selectedMessageType === 'All' || log.messageType === appliedFilters.selectedMessageType)
            .filter(log => log.recipient.toLowerCase().includes(appliedFilters.searchTerm.toLowerCase()));
    }, [appliedFilters]);

    const paginatedLogs = useMemo(() => {
        const startIndex = (currentPage - 1) * rowsPerPage;
        return filteredLogs.slice(startIndex, startIndex + rowsPerPage);
    }, [filteredLogs, currentPage]);
    
    const totalPages = Math.ceil(filteredLogs.length / rowsPerPage);

    const analyticsStats = useMemo(() => {
        if (!appliedFilters) return [ { title: 'Total Sent', value: '—' }, { title: 'Delivery Rate', value: '—' }, { title: 'Failed & Bounced', value: '—' }, { title: 'Avg. Delivery Latency', value: '—' }, { title: 'Total Cost', value: '—' } ].map(s => ({ ...s, change: '', changeType: 'increase' }));
        
        const totalSent = filteredLogs.length;
        const delivered = filteredLogs.filter(log => log.status === DeliveryStatus.Delivered).length;
        const failed = filteredLogs.filter(log => log.status === DeliveryStatus.Failed).length;
        const bounced = filteredLogs.filter(log => log.status === DeliveryStatus.Bounced).length;
        const totalCost = filteredLogs.reduce((sum, log) => sum + log.cost, 0);
        const latencies = filteredLogs.filter(log => log.deliveryTimestamp).map(log => new Date(log.deliveryTimestamp!).getTime() - new Date(log.sendTimestamp).getTime());
        const avgLatency = latencies.length > 0 ? (latencies.reduce((a, b) => a + b, 0) / latencies.length / 1000).toFixed(2) : '0.00';

        return [
            { title: 'Total Sent', value: totalSent.toLocaleString(), change: '', changeType: 'increase' },
            { title: 'Delivery Rate', value: `${totalSent > 0 ? ((delivered / totalSent) * 100).toFixed(1) : '0.0'}%`, change: `Delivered: ${delivered}`, changeType: 'increase' },
            { title: 'Failed & Bounced', value: `${failed + bounced}`, change: `${((failed + bounced) / totalSent * 100 || 0).toFixed(1)}%`, changeType: 'decrease' },
            { title: 'Avg. Delivery Latency', value: `${avgLatency}s`, change: '', changeType: 'increase' },
            { title: 'Total Cost', value: `₹${totalCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`, change: '', changeType: 'increase' },
        ];
    }, [filteredLogs, appliedFilters]);
    
    const trendsData = useMemo(() => {
        if (!appliedFilters) return [];
        const dailyStats: Record<string, { sent: number; delivered: number; failed: number; bounced: number }> = {};
        filteredLogs.forEach(log => {
            const date = log.sendTimestamp.split(' ')[0];
            if (!dailyStats[date]) dailyStats[date] = { sent: 0, delivered: 0, failed: 0, bounced: 0 };
            dailyStats[date].sent++;
            if (log.status === DeliveryStatus.Delivered) dailyStats[date].delivered++;
            if (log.status === DeliveryStatus.Failed) dailyStats[date].failed++;
            if (log.status === DeliveryStatus.Bounced) dailyStats[date].bounced++;
        });
        return Object.entries(dailyStats).map(([date, stats]) => ({ date, ...stats })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [filteredLogs, appliedFilters]);
    
    const operatorData = useMemo(() => {
        if (!appliedFilters) return [];
        const operatorStats: Record<string, { sent: number; delivered: number }> = {};
        filteredLogs.forEach(log => {
            if (!operatorStats[log.operator]) operatorStats[log.operator] = { sent: 0, delivered: 0 };
            operatorStats[log.operator].sent++;
            if (log.status === DeliveryStatus.Delivered) operatorStats[log.operator].delivered++;
        });
        return Object.entries(operatorStats).map(([operator, stats]) => ({ name: operator, rate: stats.sent > 0 ? (stats.delivered / stats.sent) * 100 : 0 })).sort((a, b) => b.rate - a.rate);
    }, [filteredLogs, appliedFilters]);

    const geoData = useMemo(() => {
        if (!appliedFilters) return [];
        const geoStats: Record<string, { sent: number; delivered: number }> = {};
        filteredLogs.forEach(log => {
            if (!geoStats[log.geoLocation]) geoStats[log.geoLocation] = { sent: 0, delivered: 0 };
            geoStats[log.geoLocation].sent++;
            if (log.status === DeliveryStatus.Delivered) geoStats[log.geoLocation].delivered++;
        });
        return Object.entries(geoStats).map(([location, stats]) => ({ name: location, rate: stats.sent > 0 ? (stats.delivered / stats.sent) * 100 : 0 })).sort((a, b) => b.rate - a.rate);
    }, [filteredLogs, appliedFilters]);

    const templateData = useMemo(() => {
        if (!appliedFilters) return [];
        const templateStats: Record<string, { sent: number; delivered: number }> = {};
        filteredLogs.forEach(log => {
            if (!templateStats[log.templateId]) templateStats[log.templateId] = { sent: 0, delivered: 0 };
            templateStats[log.templateId].sent++;
            if (log.status === DeliveryStatus.Delivered) templateStats[log.templateId].delivered++;
        });
        return Object.entries(templateStats).map(([id, stats]) => ({ name: `ID: ${id}`, rate: stats.sent > 0 ? (stats.delivered / stats.sent) * 100 : 0 })).sort((a, b) => b.rate - a.rate);
    }, [filteredLogs, appliedFilters]);
    
    const failureStats = useMemo(() => {
        if (!appliedFilters || filteredLogs.length === 0) return [];
        const failures = filteredLogs.filter(log => log.failureCode !== null);
        if (failures.length === 0) return [];

        const codeCounts: Record<number, number> = {};
        failures.forEach(log => { const code = log.failureCode!; codeCounts[code] = (codeCounts[code] || 0) + 1; });

        const totalFailures = failures.length;
        return Object.entries(codeCounts).map(([code, count]) => ({ reason: code, description: SMS_ERROR_CODES[code] || `Unknown Code: ${code}`, count, percentage: (count / totalFailures) * 100 })).sort((a, b) => b.count - a.count);
    }, [filteredLogs, appliedFilters]);

    const exportToCsv = () => {
        if (filteredLogs.length === 0) { alert("No data to export."); return; }
        const headers = ["ID", "Campaign Name", "Recipient", "Sender ID", "Template ID", "Send Timestamp", "Delivery Timestamp", "Status", "Failure Reason", "Failure Code", "Operator", "Geo Location", "Message Type", "Cost", "Clicked", "User Reply"];
        const rows = filteredLogs.map(log => [ log.id, `"${log.campaignName.replace(/"/g, '""')}"`, log.recipient, log.senderId, log.templateId, log.sendTimestamp, log.deliveryTimestamp || '', log.status, `"${(log.failureCode !== null ? (SMS_ERROR_CODES[log.failureCode] || '') : '').replace(/"/g, '""')}"`, log.failureCode !== null ? log.failureCode : '', log.operator, log.geoLocation, log.messageType, log.cost, log.clicked, `"${(log.userReply || '').replace(/"/g, '""')}"` ].join(','));
        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "sms_report.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };


    const StatusBadge: React.FC<{ status: DeliveryStatus }> = ({ status }) => {
        const classes = { [DeliveryStatus.Delivered]: 'bg-veryLightGreen text-freshGreen', [DeliveryStatus.Failed]: 'bg-veryLightRed text-softRed', [DeliveryStatus.Bounced]: 'bg-veryLightAmber text-warmAmber', [DeliveryStatus.Pending]: 'bg-veryLightBlue text-softBlue', };
        return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${classes[status]}`}>{status}</span>
    }
    
    const FailureReasonChart: React.FC<{ data: ReturnType<typeof useMemo> }> = ({ data }) => {
        if (!data || data.length === 0) return <NoDataForChart title="Failure Reason Distribution" />;
        return (
            <div className="bg-softCream p-4 rounded-lg h-64 flex flex-col">
                <h4 className="font-bold text-charcoal mb-2 flex-shrink-0">Failure Reason Distribution</h4>
                <div className="space-y-2 overflow-y-auto pr-2 text-sm flex-grow">
                    {data.map((item: { reason: string, description: string, count: number, percentage: number }) => (
                        <div key={item.reason}>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-mediumGray truncate" title={item.description}>{item.description}</span>
                                <span className="font-semibold text-charcoal flex-shrink-0 pl-2">{item.count} ({item.percentage.toFixed(1)}%)</span>
                            </div>
                            <div className="w-full bg-palePink rounded-full h-2.5">
                                <div className="bg-softRed h-2.5 rounded-full" style={{ width: `${item.percentage}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                 <div>
                    <h2 className="text-2xl font-semibold text-charcoal">Bulk SMS Analytics Dashboard</h2>
                    <p className="text-mediumGray mt-1">Deep dive into your campaign performance and delivery metrics.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={exportToCsv} disabled={!appliedFilters || filteredLogs.length === 0} className="text-sm font-semibold bg-vibrantPink text-offWhite py-2 px-4 rounded-lg hover:bg-darkMagenta disabled:bg-disabledGray disabled:cursor-not-allowed">Export CSV</button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 p-4 bg-softCream rounded-lg border border-softPinkBorder items-end">
                <div className="lg:col-span-2">
                    <label className="block text-xs font-medium text-mediumGray mb-1">Date Range</label>
                    <div className="flex items-center gap-2">
                        <input type="date" value={filterCriteria.startDate} onChange={e => handleFilterChange('startDate', e.target.value)} className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm w-full" />
                        <span className="text-mediumGray">-</span>
                        <input type="date" value={filterCriteria.endDate} onChange={e => handleFilterChange('endDate', e.target.value)} className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm w-full" />
                    </div>
                </div>
                <div>
                    <label className="block text-xs font-medium text-mediumGray mb-1">Campaign</label>
                    <select value={filterCriteria.selectedCampaign} onChange={e => handleFilterChange('selectedCampaign', e.target.value)} className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm w-full">
                        {campaignNames.map(name => <option key={name} value={name}>{name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-mediumGray mb-1">Operator</label>
                    <select value={filterCriteria.selectedOperator} onChange={e => handleFilterChange('selectedOperator', e.target.value)} className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm w-full">
                        {operators.map(op => <option key={op} value={op.includes('All') ? 'All Operators' : op}>{op}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-mediumGray mb-1">Message Type</label>
                    <select value={filterCriteria.selectedMessageType} onChange={e => handleFilterChange('selectedMessageType', e.target.value)} className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm w-full">
                        <option value="All">All Message Types</option>
                        <option value={MessageType.Promotional}>{MessageType.Promotional}</option>
                        <option value={MessageType.Transactional}>{MessageType.Transactional}</option>
                        <option value={MessageType.OTP}>{MessageType.OTP}</option>
                    </select>
                </div>
                <button onClick={handleSubmit} className="w-full bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-4 rounded-lg text-sm shadow-subtle hover:shadow-medium">Submit</button>
            </div>


            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {analyticsStats.map(stat => <StatCard key={stat.title} stat={stat} />)}
            </section>
            
            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <nav className="flex flex-wrap space-x-2 border-b border-softPinkBorder mb-4">
                    <button onClick={() => setActiveTab('trends')} className={`${activeTab === 'trends' ? 'border-vibrantPink text-vibrantPink' : 'border-transparent text-mediumGray'} -mb-px border-b-2 py-2 px-4 text-sm font-semibold`}>Performance Trends</button>
                    <button onClick={() => setActiveTab('breakdown')} className={`${activeTab === 'breakdown' ? 'border-vibrantPink text-vibrantPink' : 'border-transparent text-mediumGray'} -mb-px border-b-2 py-2 px-4 text-sm font-semibold`}>Operator & Geo Breakdown</button>
                    <button onClick={() => setActiveTab('analysis')} className={`${activeTab === 'analysis' ? 'border-vibrantPink text-vibrantPink' : 'border-transparent text-mediumGray'} -mb-px border-b-2 py-2 px-4 text-sm font-semibold`}>Content & Failure Analysis</button>
                </nav>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activeTab === 'trends' && <>
                        <SentVsDeliveredChart data={trendsData} />
                        <HorizontalBarListChart title="Failure & Bounce Rate Trend" data={trendsData.map(d => ({ name: d.date, rate: d.sent > 0 ? (d.failed + d.bounced) / d.sent * 100 : 0 }))} color="bg-softRed" />
                    </>}
                    {activeTab === 'breakdown' && <>
                        <HorizontalBarListChart title="Delivery Rate by Operator" data={operatorData} color="bg-vibrantPink" />
                        <HorizontalBarListChart title="Delivery Success by Geo-Location" data={geoData} color="bg-freshGreen" />
                    </>}
                     {activeTab === 'analysis' && <>
                        <FailureReasonChart data={failureStats} />
                        <HorizontalBarListChart title="Template Performance" data={templateData} color="bg-softBlue" />
                    </>}
                </div>
            </div>

            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-charcoal">Detailed Delivery Logs</h3>
                    <input type="text" placeholder="Search by recipient..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm"/>
                </div>
                <div className="overflow-x-auto min-h-[200px]">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-charcoal uppercase bg-palePink">
                            <tr>
                                <th className="p-3">Recipient</th><th className="p-3">Status</th><th className="p-3">Operator</th><th className="p-3">Sender ID</th><th className="p-3">Template ID</th><th className="p-3">Failure Reason</th><th className="p-3">Failure Code</th><th className="p-3">Latency</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedLogs.map(log => {
                                const latency = log.deliveryTimestamp ? `${new Date(log.deliveryTimestamp).getTime() - new Date(log.sendTimestamp).getTime()}ms` : '-';
                                return (
                                <tr key={log.id} className="border-b border-veryLightPink">
                                    <td className="p-3 font-mono text-charcoal">{log.recipient}</td>
                                    <td className="p-3"><StatusBadge status={log.status} /></td>
                                    <td className="p-3">{log.operator}</td>
                                    <td className="p-3 font-mono">{log.senderId}</td>
                                    <td className="p-3 font-mono">{log.templateId}</td>
                                    <td className="p-3 text-softRed text-xs" title={log.failureCode !== null ? SMS_ERROR_CODES[log.failureCode] : ''}>{log.failureCode !== null ? (SMS_ERROR_CODES[log.failureCode] || '-') : '-'}</td>
                                    <td className="p-3 font-mono text-softRed text-xs">{log.failureCode !== null ? log.failureCode : '-'}</td>
                                    <td className="p-3 font-mono">{latency}</td>
                                </tr>
                            )})}
                        </tbody>
                    </table>
                    {!appliedFilters ? (<div className="text-center py-12 text-mediumGray"><p>Please select your filters and click Submit to generate a report.</p></div>
                    ) : filteredLogs.length === 0 && (<p className="text-center text-mediumGray py-8">No logs match the current filters.</p>)}
                </div>
                {totalPages > 1 && (
                     <div className="flex justify-between items-center pt-4 text-sm">
                        <span className="text-mediumGray">Page {currentPage} of {totalPages}</span>
                        <div className="flex gap-2">
                             <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 border border-softPinkBorder rounded-md hover:bg-palePink disabled:opacity-50">Previous</button>
                             <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1 border border-softPinkBorder rounded-md hover:bg-palePink disabled:opacity-50">Next</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SmsAnalyticsPage;