
import React, { useState, useEffect } from 'react';

// --- Types & Constants ---

interface CRM {
    id: string;
    name: string;
    tier: 'Tier 1 - Premium' | 'Tier 2 - Standard';
    marketShare: string;
    logo: string;
    features: {
        contactSync: boolean;
        dealSync: boolean;
        customFields: boolean;
        realTimeWebhooks: boolean;
        twoWaySync: boolean;
        eventTriggers: boolean;
    };
}

const SUPPORTED_CRMS: CRM[] = [
    { id: 'salesforce', name: 'Salesforce', tier: 'Tier 1 - Premium', marketShare: '25%', logo: 'SF', features: { contactSync: true, dealSync: true, customFields: true, realTimeWebhooks: true, twoWaySync: true, eventTriggers: true } },
    { id: 'hubspot', name: 'HubSpot', tier: 'Tier 1 - Premium', marketShare: '22%', logo: 'HS', features: { contactSync: true, dealSync: true, customFields: true, realTimeWebhooks: true, twoWaySync: true, eventTriggers: true } },
    { id: 'zoho', name: 'Zoho CRM', tier: 'Tier 1 - Premium', marketShare: '18%', logo: 'ZC', features: { contactSync: true, dealSync: true, customFields: true, realTimeWebhooks: true, twoWaySync: true, eventTriggers: true } },
    { id: 'dynamics', name: 'Microsoft Dynamics 365', tier: 'Tier 1 - Premium', marketShare: '15%', logo: 'MD', features: { contactSync: true, dealSync: true, customFields: true, realTimeWebhooks: true, twoWaySync: true, eventTriggers: true } },
    { id: 'freshsales', name: 'Freshsales', tier: 'Tier 1 - Premium', marketShare: '8%', logo: 'FS', features: { contactSync: true, dealSync: true, customFields: true, realTimeWebhooks: true, twoWaySync: true, eventTriggers: true } },
    { id: 'pipedrive', name: 'Pipedrive', tier: 'Tier 1 - Premium', marketShare: '6%', logo: 'PD', features: { contactSync: true, dealSync: true, customFields: true, realTimeWebhooks: true, twoWaySync: true, eventTriggers: true } },
    { id: 'insightly', name: 'Insightly', tier: 'Tier 2 - Standard', marketShare: '2%', logo: 'IN', features: { contactSync: true, dealSync: true, customFields: false, realTimeWebhooks: true, twoWaySync: true, eventTriggers: false } },
    { id: 'copper', name: 'Copper', tier: 'Tier 2 - Standard', marketShare: '2%', logo: 'CP', features: { contactSync: true, dealSync: true, customFields: false, realTimeWebhooks: true, twoWaySync: true, eventTriggers: false } },
    { id: 'close', name: 'Close', tier: 'Tier 2 - Standard', marketShare: '1%', logo: 'CL', features: { contactSync: true, dealSync: false, customFields: false, realTimeWebhooks: true, twoWaySync: true, eventTriggers: false } },
    { id: 'vtiger', name: 'Vtiger', tier: 'Tier 2 - Standard', marketShare: '1%', logo: 'VT', features: { contactSync: true, dealSync: true, customFields: true, realTimeWebhooks: false, twoWaySync: true, eventTriggers: false } },
];

const API_RATE_LIMITS = [
    { crm: 'Salesforce', rpm: 120, rph: 7200, rpd: 172800, notes: 'Org limits apply' },
    { crm: 'HubSpot', rpm: 600, rph: 36000, rpd: 720000, notes: 'Free tier: 10k/day' },
    { crm: 'Zoho CRM', rpm: 300, rph: 18000, rpd: 432000, notes: 'Throttled at 100/sec' },
    { crm: 'Freshsales', rpm: 500, rph: 30000, rpd: 600000, notes: 'Per user limits' },
    { crm: 'Pipedrive', rpm: 600, rph: 36000, rpd: 720000, notes: 'Free tier: 500/day' },
];

// --- Shared State Helper ---
type ConnectionStatus = 'Connected' | 'Available' | 'Connecting';

// --- Sub-Components ---

const OverviewTab = ({ setActiveTab, crmStatuses }: { setActiveTab: (tab: string) => void, crmStatuses: Record<string, ConnectionStatus> }) => (
    <div className="space-y-8 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
                <h2 className="text-2xl font-bold text-charcoal mb-4">Why Connect Your CRM?</h2>
                <p className="text-mediumGray mb-6 leading-relaxed">
                    Connecting your Customer Relationship Management (CRM) system with SETU's omnichannel platform unlocks powerful automation and data synchronization capabilities. 
                    Eliminate manual data entry, ensure your customer lists are always up-to-date, and trigger personalized communication workflows based on real-time CRM events.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-xl border border-softPinkBorder shadow-sm">
                        <div className="text-vibrantPink mb-2 text-2xl">🔄</div>
                        <h4 className="font-bold text-charcoal">Bi-Directional Sync</h4>
                        <p className="text-sm text-mediumGray">Keep contacts and deals updated in both systems automatically.</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-softPinkBorder shadow-sm">
                        <div className="text-vibrantPink mb-2 text-2xl">⚡</div>
                        <h4 className="font-bold text-charcoal">Event Triggers</h4>
                        <p className="text-sm text-mediumGray">Send SMS/WhatsApp messages instantly when a deal stage changes.</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-softPinkBorder shadow-sm">
                        <div className="text-vibrantPink mb-2 text-2xl">📊</div>
                        <h4 className="font-bold text-charcoal">Activity Logging</h4>
                        <p className="text-sm text-mediumGray">Log every message sent and received directly into the CRM timeline.</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-softPinkBorder shadow-sm">
                        <div className="text-vibrantPink mb-2 text-2xl">🔐</div>
                        <h4 className="font-bold text-charcoal">Secure & Compliant</h4>
                        <p className="text-sm text-mediumGray">Enterprise-grade encryption, GDPR compliance, and PII masking.</p>
                    </div>
                </div>
            </div>
            <div className="bg-charcoal text-white p-6 rounded-xl shadow-lg flex flex-col justify-center items-center text-center">
                <h3 className="text-xl font-bold mb-2">Ready to integrate?</h3>
                <p className="text-gray-300 mb-6 text-sm">Select a CRM from the list below to get started with our guided setup wizard.</p>
                <button onClick={() => setActiveTab('connectors')} className="bg-vibrantPink hover:bg-darkMagenta text-white font-bold py-3 px-8 rounded-lg shadow-md transition-all transform hover:scale-105">
                    Browse Connector Marketplace
                </button>
            </div>
        </div>

        <div>
            <h3 className="text-xl font-bold text-charcoal mb-4">Supported Platforms & Feature Matrix</h3>
            <div className="overflow-x-auto rounded-xl border border-softPinkBorder">
                <table className="w-full text-sm text-left bg-white">
                    <thead className="bg-palePink text-charcoal text-xs uppercase font-bold">
                        <tr>
                            <th className="px-6 py-4">CRM Platform</th>
                            <th className="px-6 py-4">Tier</th>
                            <th className="px-6 py-4 text-center">Status</th>
                            <th className="px-6 py-4 text-center">Contacts</th>
                            <th className="px-6 py-4 text-center">Deals</th>
                            <th className="px-6 py-4 text-center">Custom Fields</th>
                            <th className="px-6 py-4 text-center">Webhooks</th>
                            <th className="px-6 py-4 text-center">2-Way Sync</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {SUPPORTED_CRMS.map(crm => (
                            <tr key={crm.id} className="hover:bg-softCream transition-colors">
                                <td className="px-6 py-4 font-semibold text-charcoal flex items-center gap-3">
                                    <span className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">{crm.logo}</span>
                                    {crm.name}
                                </td>
                                <td className="px-6 py-4 text-xs">
                                    <span className={`px-2 py-1 rounded-full ${crm.tier.includes('Tier 1') ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-600'}`}>
                                        {crm.tier.split(' - ')[0]}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center text-xs">
                                    <span className={`px-2 py-1 rounded-full ${crmStatuses[crm.id] === 'Connected' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-500'}`}>
                                        {crmStatuses[crm.id] || 'Available'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center">{crm.features.contactSync ? '✅' : '⏳'}</td>
                                <td className="px-6 py-4 text-center">{crm.features.dealSync ? '✅' : '⏳'}</td>
                                <td className="px-6 py-4 text-center">{crm.features.customFields ? '✅' : '⏳'}</td>
                                <td className="px-6 py-4 text-center">{crm.features.realTimeWebhooks ? '✅' : '⏳'}</td>
                                <td className="px-6 py-4 text-center">{crm.features.twoWaySync ? '✅' : '⏳'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

const ConnectorsTab = ({ 
    crmStatuses, 
    onConnect, 
    onManage 
}: { 
    crmStatuses: Record<string, ConnectionStatus>, 
    onConnect: (id: string) => void, 
    onManage: (id: string) => void 
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <input 
                    type="text" 
                    placeholder="Search for a CRM..." 
                    className="w-full sm:w-96 p-3 rounded-lg border border-softPinkBorder focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink outline-none"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
                <div className="flex gap-2">
                    <span className="text-sm font-semibold text-charcoal bg-white px-3 py-1.5 rounded border border-softPinkBorder">Filter: All</span>
                    <span className="text-sm font-semibold text-mediumGray bg-white px-3 py-1.5 rounded border border-softPinkBorder">Sort: Popularity</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {SUPPORTED_CRMS.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())).map(crm => {
                    const status = crmStatuses[crm.id] || 'Available';
                    return (
                        <div key={crm.id} className="bg-white rounded-xl border border-softPinkBorder p-5 hover:shadow-medium transition-all group flex flex-col h-full">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-xl font-bold text-charcoal border border-gray-100 group-hover:border-vibrantPink transition-colors">
                                    {crm.logo}
                                </div>
                                <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${status === 'Connected' ? 'bg-green-100 text-green-700' : status === 'Connecting' ? 'bg-amber-100 text-amber-700 animate-pulse' : 'bg-gray-100 text-gray-500'}`}>
                                    {status}
                                </span>
                            </div>
                            <h4 className="text-lg font-bold text-charcoal mb-1">{crm.name}</h4>
                            <p className="text-xs text-mediumGray mb-4">{crm.tier} • {crm.marketShare} Market Share</p>
                            
                            <div className="mt-auto space-y-3">
                                <div className="flex flex-wrap gap-1">
                                    {Object.entries(crm.features).slice(0, 3).map(([key, val]) => (
                                        val && <span key={key} className="text-[10px] bg-softCream text-charcoal px-1.5 py-0.5 rounded border border-softPinkBorder/50 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                    ))}
                                    <span className="text-[10px] text-gray-400 px-1.5 py-0.5">+3 more</span>
                                </div>
                                <button 
                                    onClick={() => status === 'Connected' ? onManage(crm.id) : onConnect(crm.id)}
                                    disabled={status === 'Connecting'}
                                    className={`w-full py-2 rounded-lg text-sm font-bold transition-colors ${
                                        status === 'Connected' 
                                            ? 'bg-palePink text-vibrantPink border border-vibrantPink' 
                                            : status === 'Connecting'
                                                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                                : 'bg-charcoal text-white hover:bg-black'
                                    }`}
                                >
                                    {status === 'Connected' ? 'Configure' : status === 'Connecting' ? 'Connecting...' : 'Connect'}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const DashboardTab = ({ activeCrmId }: { activeCrmId: string }) => {
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [lastSyncTime, setLastSyncTime] = useState('2 mins ago');

    const handleSync = () => {
        setIsRefreshing(true);
        setTimeout(() => {
            setIsRefreshing(false);
            setLastSyncTime('Just now');
        }, 2000);
    };

    const currentCrmName = SUPPORTED_CRMS.find(c => c.id === activeCrmId)?.name || 'Salesforce';

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Control Bar */}
            <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-softPinkBorder">
                <div className="flex items-center gap-3">
                    <span className="font-bold text-charcoal">Monitoring: {currentCrmName}</span>
                    <span className="text-xs text-mediumGray bg-gray-100 px-2 py-1 rounded">Last Sync: {lastSyncTime}</span>
                </div>
                <button 
                    onClick={handleSync}
                    className="flex items-center gap-2 text-sm font-semibold text-vibrantPink hover:bg-palePink px-4 py-2 rounded-lg transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4l1.5 1.5A9 9 0 0120.5 10.5M20 20l-1.5-1.5A9 9 0 003.5 13.5" /></svg>
                    {isRefreshing ? 'Syncing...' : 'Sync Now'}
                </button>
            </div>

            {/* Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <p className="text-xs font-bold text-mediumGray uppercase">Overall Health</p>
                    <div className="flex items-center gap-2 mt-2">
                        <div className="w-3 h-3 bg-freshGreen rounded-full animate-pulse"></div>
                        <p className="text-2xl font-bold text-charcoal">Healthy</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">API Latency: 45ms</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <p className="text-xs font-bold text-mediumGray uppercase">Total Synced</p>
                    <p className="text-2xl font-bold text-charcoal mt-2">54,230</p>
                    <p className="text-xs text-freshGreen mt-1">100% Success Rate</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <p className="text-xs font-bold text-mediumGray uppercase">Pending Sync</p>
                    <p className="text-2xl font-bold text-charcoal mt-2">5</p>
                    <p className="text-xs text-warmAmber mt-1">Processing...</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <p className="text-xs font-bold text-mediumGray uppercase">Errors (24h)</p>
                    <p className="text-2xl font-bold text-charcoal mt-2">2</p>
                    <p className="text-xs text-softRed mt-1">Action Required</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Activity Feed */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-charcoal text-lg">Real-Time Sync Activity</h3>
                        <button className="text-xs text-vibrantPink font-bold hover:underline">View All Logs</button>
                    </div>
                    <div className="space-y-4">
                        {[
                            { time: '14:32', msg: `Synced 150 contacts from ${currentCrmName}`, type: 'success' },
                            { time: '14:28', msg: '3 conflicts detected, resolved using last-write-wins', type: 'warning' },
                            { time: '14:15', msg: 'Webhook delivered successfully', type: 'success' },
                            { time: '13:50', msg: 'API rate limit warning (450/500 reqs used)', type: 'error' },
                            { time: '13:45', msg: `Deal "Project Alpha" updated in ${currentCrmName}`, type: 'success' },
                        ].map((log, i) => (
                            <div key={i} className="flex gap-4 items-start border-b border-gray-100 last:border-0 pb-3 last:pb-0">
                                <span className="text-xs font-mono text-mediumGray mt-0.5 min-w-[40px]">{log.time}</span>
                                <div className="flex-1">
                                    <p className="text-sm text-charcoal">{log.msg}</p>
                                </div>
                                <span className={`text-xs px-2 py-0.5 rounded uppercase font-bold ${
                                    log.type === 'success' ? 'bg-green-100 text-green-700' : 
                                    log.type === 'warning' ? 'bg-amber-100 text-amber-700' : 
                                    'bg-red-100 text-red-700'
                                }`}>{log.type}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Field Status */}
                <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <h3 className="font-bold text-charcoal text-lg mb-6">Sync Status by Field</h3>
                    <div className="space-y-4">
                        {[
                            { name: 'Contact Name', synced: 50000, failed: 0 },
                            { name: 'Email Address', synced: 48500, failed: 1500 },
                            { name: 'Phone Number', synced: 49000, failed: 1000 },
                            { name: 'Company', synced: 45000, failed: 5000 },
                        ].map((field, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="font-bold text-charcoal">{field.name}</span>
                                    <span className="text-mediumGray">{field.synced.toLocaleString()} / {(field.synced + field.failed).toLocaleString()}</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2 flex overflow-hidden">
                                    <div className="bg-freshGreen h-full" style={{ width: `${(field.synced / (field.synced + field.failed)) * 100}%` }}></div>
                                    <div className="bg-softRed h-full" style={{ width: `${(field.failed / (field.synced + field.failed)) * 100}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 p-4 bg-softCream rounded-lg border border-dashed border-lightRose text-xs text-mediumGray">
                        <strong>Note:</strong> Failed records are usually due to missing mandatory fields or invalid formats in the source CRM. Check error logs for details.
                    </div>
                </div>
            </div>
        </div>
    );
};

const DocumentationTab = () => (
    <div className="space-y-10 animate-fade-in max-w-5xl mx-auto">
        {/* Setup Guides */}
        <section className="bg-white p-8 rounded-xl border border-softPinkBorder shadow-sm">
            <h3 className="text-2xl font-bold text-charcoal mb-6 border-b border-gray-100 pb-4">Setup Guides for Top 5 CRMs</h3>
            <div className="space-y-8">
                {/* Salesforce */}
                <div>
                    <h4 className="text-lg font-bold text-blue-600 mb-2 flex items-center gap-2">
                        <span className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center text-xs">SF</span> Salesforce Setup
                    </h4>
                    <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
                        <li><strong>Pre-requisites:</strong> Admin access to Salesforce Org, "API Enabled" permission set.</li>
                        <li><strong>Install Package:</strong> Go to AppExchange and install the "SETU Connector" managed package.</li>
                        <li><strong>Authentication:</strong> In SETU, click "Connect Salesforce" &gt; Log in via OAuth &gt; "Allow Access".</li>
                        <li><strong>Field Mapping:</strong> Navigate to Configuration &gt; Field Mapping. Map 'MobilePhone' to 'Phone' in SETU.</li>
                        <li><strong>Test:</strong> Click "Test Connection". A sample contact will be created in SETU.</li>
                    </ol>
                </div>
                {/* HubSpot */}
                <div>
                    <h4 className="text-lg font-bold text-orange-600 mb-2 flex items-center gap-2">
                        <span className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center text-xs">HS</span> HubSpot Setup
                    </h4>
                    <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
                        <li><strong>Marketplace:</strong> Find "SETU" in the HubSpot App Marketplace and click "Install App".</li>
                        <li><strong>Account Selection:</strong> Choose the HubSpot portal you wish to connect.</li>
                        <li><strong>Workflow Scopes:</strong> Grant permissions for `crm.objects.contacts.read` and `crm.objects.deals.read`.</li>
                        <li><strong>Webhook:</strong> SETU automatically registers a webhook for `contact.creation` events.</li>
                    </ol>
                </div>
            </div>
        </section>

        {/* API Rate Limits */}
        <section className="bg-white p-8 rounded-xl border border-softPinkBorder shadow-sm">
            <h3 className="text-2xl font-bold text-charcoal mb-6">API Rate Limits by Platform</h3>
            <div className="overflow-x-auto border rounded-lg border-gray-200">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 font-bold text-charcoal">
                        <tr><th className="p-3">CRM</th><th className="p-3">Req/Min</th><th className="p-3">Req/Day</th><th className="p-3">Notes</th></tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {API_RATE_LIMITS.map((limit, i) => (
                            <tr key={i}>
                                <td className="p-3 font-semibold">{limit.crm}</td>
                                <td className="p-3">{limit.rpm}</td>
                                <td className="p-3">{limit.rpd.toLocaleString()}</td>
                                <td className="p-3 text-gray-500 text-xs">{limit.notes}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>

        {/* Error Handling */}
        <section className="bg-white p-8 rounded-xl border border-softPinkBorder shadow-sm">
            <h3 className="text-2xl font-bold text-charcoal mb-6">Common Errors & Troubleshooting</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                    <h5 className="font-bold text-red-700 mb-2">Auth Error (401/403)</h5>
                    <p className="text-xs text-gray-700 mb-2"><strong>Cause:</strong> OAuth token expired or permissions revoked.</p>
                    <p className="text-xs text-gray-700"><strong>Fix:</strong> Click "Reauthorize" in the Connector settings. Check CRM user permissions.</p>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                    <h5 className="font-bold text-orange-700 mb-2">Rate Limit (429)</h5>
                    <p className="text-xs text-gray-700 mb-2"><strong>Cause:</strong> Too many requests/sec.</p>
                    <p className="text-xs text-gray-700"><strong>Fix:</strong> The system automatically retries with exponential backoff. If persistent, request a limit increase.</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <h5 className="font-bold text-blue-700 mb-2">Mapping Error (400)</h5>
                    <p className="text-xs text-gray-700 mb-2"><strong>Cause:</strong> Data type mismatch (e.g., text to number).</p>
                    <p className="text-xs text-gray-700"><strong>Fix:</strong> Check "Field Mapping" tab. Ensure types are compatible or use a transform function.</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h5 className="font-bold text-gray-700 mb-2">Sync Timeout (504)</h5>
                    <p className="text-xs text-gray-700 mb-2"><strong>Cause:</strong> Large dataset or slow CRM API.</p>
                    <p className="text-xs text-gray-700"><strong>Fix:</strong> Reduce batch size in "Advanced Settings" or try syncing during off-peak hours.</p>
                </div>
            </div>
        </section>

        {/* Security */}
        <section className="bg-white p-8 rounded-xl border border-softPinkBorder shadow-sm">
            <h3 className="text-2xl font-bold text-charcoal mb-6">Security & Compliance</h3>
            <ul className="space-y-4 text-sm text-gray-700">
                <li className="flex gap-3"><span className="text-xl">🔐</span> <div><strong>End-to-End Encryption:</strong> All data in transit is secured via TLS 1.3. API keys are AES-256 encrypted at rest.</div></li>
                <li className="flex gap-3"><span className="text-xl">🛡️</span> <div><strong>GDPR Compliance:</strong> "Right to Erasure" supported. Deleting a contact in SETU can optionally delete it in CRM via config.</div></li>
                <li className="flex gap-3"><span className="text-xl">👁️</span> <div><strong>PII Masking:</strong> Sensitive fields (Email, Phone) are masked in all logs and debug outputs (e.g., u***r@domain.com).</div></li>
                <li className="flex gap-3"><span className="text-xl">📜</span> <div><strong>Audit Trail:</strong> Every sync event, mapping change, and manual override is logged with user ID and timestamp for 90 days.</div></li>
            </ul>
        </section>
    </div>
);

const ConfigurationTab = ({ activeCrmId }: { activeCrmId: string }) => {
    // --- State for Interactivity ---
    const [fieldMapping, setFieldMapping] = useState([
        { s: 'Name', t: 'Full Name' },
        { s: 'Phone', t: 'MobilePhone' },
        { s: 'Email', t: 'Email' },
        { s: 'Company', t: 'Account.Name' },
        { s: 'Status', t: 'LeadStatus' }
    ]);
    const [automation1, setAutomation1] = useState(true);
    const [automation2, setAutomation2] = useState(false);
    const [webhook1, setWebhook1] = useState(true);
    const [webhook2, setWebhook2] = useState(true);
    const [webhook3, setWebhook3] = useState(false);
    const [webhook4, setWebhook4] = useState(true);

    const handleSaveMapping = () => {
        alert(`Field mappings saved for ${SUPPORTED_CRMS.find(c => c.id === activeCrmId)?.name || 'CRM'}!`);
    };

    const handleAddField = () => {
        setFieldMapping([...fieldMapping, { s: 'Custom...', t: 'Select...' }]);
    };

    const handleUpdateMapping = (index: number, field: 's' | 't', value: string) => {
        const newMapping = [...fieldMapping];
        newMapping[index][field] = value;
        setFieldMapping(newMapping);
    };

    const handleCreateWorkflow = () => {
        alert("Workflow builder modal would open here.");
    };

    const copyWebhook = () => {
        navigator.clipboard.writeText("https://api.mysite.com/webhooks/crm");
        alert("Webhook URL copied to clipboard!");
    };

    const currentCrmName = SUPPORTED_CRMS.find(c => c.id === activeCrmId)?.name || 'Salesforce';

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-palePink p-4 rounded-xl border border-softPinkBorder flex justify-between items-center">
                <h3 className="font-bold text-charcoal">Configuring: {currentCrmName}</h3>
                <span className="text-xs text-mediumGray">Last saved: Just now</span>
            </div>

            {/* Field Mapping */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-charcoal">Field Mapping</h3>
                    <button onClick={handleSaveMapping} className="text-sm bg-vibrantPink text-white px-4 py-2 rounded-lg font-bold hover:bg-darkMagenta transition-colors">Save Mapping</button>
                </div>
                <div className="space-y-2">
                    <div className="grid grid-cols-3 gap-4 text-xs font-bold text-gray-500 uppercase bg-gray-50 p-3 rounded">
                        <div>SETU Field</div>
                        <div className="text-center">Direction</div>
                        <div>CRM Field</div>
                    </div>
                    {fieldMapping.map((row, i) => (
                        <div key={i} className="grid grid-cols-3 gap-4 items-center p-2 border-b border-gray-100 last:border-0">
                            {row.s === 'Custom...' ? (
                                <input 
                                    value={row.s} 
                                    onChange={(e) => handleUpdateMapping(i, 's', e.target.value)}
                                    className="border border-gray-300 rounded p-1.5 text-sm w-full"
                                    onClick={(e) => e.currentTarget.value === 'Custom...' && handleUpdateMapping(i, 's', '')}
                                />
                            ) : (
                                <div className="text-sm font-medium text-charcoal px-1">{row.s}</div>
                            )}
                            <div className="flex justify-center text-mediumGray text-lg">↔</div>
                            <select 
                                value={row.t} 
                                onChange={(e) => handleUpdateMapping(i, 't', e.target.value)}
                                className="bg-white border border-gray-300 rounded p-1.5 text-sm w-full outline-none focus:border-vibrantPink"
                            >
                                <option>{row.t}</option>
                                <option>Custom Field 1</option>
                                <option>Custom Field 2</option>
                                <option>Notes</option>
                            </select>
                        </div>
                    ))}
                    <button onClick={handleAddField} className="text-sm text-vibrantPink font-semibold mt-4 hover:underline flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                        Add Custom Field
                    </button>
                </div>
            </div>

            {/* Automations */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                <h3 className="text-lg font-bold text-charcoal mb-6">Real-Time Automations</h3>
                <div className="space-y-4">
                    <div className="p-4 border rounded-lg flex justify-between items-center bg-softCream">
                        <div>
                            <p className="font-bold text-charcoal">New Lead Welcome</p>
                            <p className="text-xs text-mediumGray">IF Contact Created in CRM → Send WhatsApp "Welcome" Template</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={automation1} onChange={e => setAutomation1(e.target.checked)} className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-freshGreen"></div>
                        </label>
                    </div>
                    <div className="p-4 border rounded-lg flex justify-between items-center bg-white hover:bg-gray-50 transition-colors">
                        <div>
                            <p className="font-bold text-charcoal">Deal Closed Won</p>
                            <p className="text-xs text-mediumGray">IF Deal Stage = "Closed Won" → Add to "Customers" List in SETU</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={automation2} onChange={e => setAutomation2(e.target.checked)} className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-freshGreen"></div>
                        </label>
                    </div>
                    <button onClick={handleCreateWorkflow} className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 font-bold hover:border-vibrantPink hover:text-vibrantPink transition-colors">
                        + Create New Workflow
                    </button>
                </div>
            </div>

            {/* Webhooks Config */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                <h3 className="text-lg font-bold text-charcoal mb-4">Webhook Configuration</h3>
                <p className="text-sm text-mediumGray mb-4">Subscribe to real-time events to trigger actions in external systems.</p>
                <div className="flex gap-4 mb-4">
                    <input type="text" value="https://api.mysite.com/webhooks/crm" className="flex-grow border border-gray-300 rounded p-2 text-sm bg-gray-50 outline-none" readOnly />
                    <button onClick={copyWebhook} className="bg-charcoal text-white px-4 rounded text-sm font-bold hover:bg-black transition-colors">Copy</button>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={webhook1} onChange={e => setWebhook1(e.target.checked)} className="accent-vibrantPink h-4 w-4"/> contact.created</label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={webhook2} onChange={e => setWebhook2(e.target.checked)} className="accent-vibrantPink h-4 w-4"/> contact.updated</label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={webhook3} onChange={e => setWebhook3(e.target.checked)} className="accent-vibrantPink h-4 w-4"/> deal.updated</label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={webhook4} onChange={e => setWebhook4(e.target.checked)} className="accent-vibrantPink h-4 w-4"/> message.received</label>
                </div>
            </div>
        </div>
    );
};

// --- Main Page ---

const CrmConnectorsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [crmStatuses, setCrmStatuses] = useState<Record<string, ConnectionStatus>>({
        salesforce: 'Connected',
        hubspot: 'Available',
        zoho: 'Available',
        dynamics: 'Available',
        freshsales: 'Available',
        pipedrive: 'Available',
        insightly: 'Available',
        copper: 'Available',
        close: 'Available',
        vtiger: 'Available',
    });
    const [activeCrmId, setActiveCrmId] = useState('salesforce');

    const handleConnect = (id: string) => {
        setCrmStatuses(prev => ({ ...prev, [id]: 'Connecting' }));
        setTimeout(() => {
            setCrmStatuses(prev => ({ ...prev, [id]: 'Connected' }));
            alert(`${SUPPORTED_CRMS.find(c => c.id === id)?.name} connected successfully! Redirecting to configuration...`);
            setActiveCrmId(id);
            setActiveTab('configuration');
        }, 1500);
    };

    const handleManage = (id: string) => {
        setActiveCrmId(id);
        setActiveTab('configuration');
    };

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-end mb-8 gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-charcoal">CRM Connectors</h2>
                    <p className="text-mediumGray mt-1">Seamlessly integrate SETU with your existing CRM ecosystem.</p>
                </div>
                <button onClick={() => setActiveTab('connectors')} className="bg-vibrantPink hover:bg-darkMagenta text-white font-bold py-2.5 px-6 rounded-lg shadow-subtle transition-colors flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                    Add New Connector
                </button>
            </div>

            {/* Navigation */}
            <div className="bg-white border-b border-softPinkBorder mb-6 sticky top-0 z-10 rounded-t-lg shadow-sm">
                <nav className="flex space-x-1 p-1 overflow-x-auto">
                    {[
                        { id: 'overview', label: 'Overview & Marketplace' },
                        { id: 'connectors', label: 'Connector Library' },
                        { id: 'dashboard', label: 'Sync Dashboard' },
                        { id: 'configuration', label: 'Configuration' },
                        { id: 'documentation', label: 'Documentation & Guides' },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-5 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
                                activeTab === tab.id
                                    ? 'border-vibrantPink text-vibrantPink bg-palePink/20'
                                    : 'border-transparent text-mediumGray hover:text-charcoal hover:bg-gray-50'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Content Area */}
            <div className="pb-12">
                {activeTab === 'overview' && <OverviewTab setActiveTab={setActiveTab} crmStatuses={crmStatuses} />}
                {activeTab === 'connectors' && <ConnectorsTab crmStatuses={crmStatuses} onConnect={handleConnect} onManage={handleManage} />}
                {activeTab === 'dashboard' && <DashboardTab activeCrmId={activeCrmId} />}
                {activeTab === 'configuration' && <ConfigurationTab activeCrmId={activeCrmId} />}
                {activeTab === 'documentation' && <DocumentationTab />}
            </div>
        </div>
    );
};

export default CrmConnectorsPage;
