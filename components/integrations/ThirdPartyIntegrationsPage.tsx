
import React, { useState, useMemo, useEffect } from 'react';

// --- Types & Constants ---

type Category = 'All' | 'E-commerce' | 'Marketing' | 'Project Mgmt' | 'Analytics' | 'Finance' | 'HR' | 'Support';

interface Integration {
    id: string;
    name: string;
    category: Category;
    logo: string; // Emoji or short code for now
    description: string;
    status: 'Connected' | 'Available' | 'Maintenance' | 'Beta';
    rating: number;
    users: string; // e.g. "10k+"
    tier: 'Native' | 'API' | 'Webhooks';
    setupTime: string;
    authType: 'OAuth' | 'API Key';
}

const INTEGRATIONS: Integration[] = [
    // E-Commerce
    { id: 'shopify', name: 'Shopify', category: 'E-commerce', logo: '🛍️', description: 'Sync orders, customers, and trigger SMS/WhatsApp automations.', status: 'Available', rating: 5, users: '50k+', tier: 'Native', setupTime: '5 min', authType: 'OAuth' },
    { id: 'woocommerce', name: 'WooCommerce', category: 'E-commerce', logo: '🟣', description: 'Connect your WordPress store for real-time order updates.', status: 'Available', rating: 5, users: '45k+', tier: 'Native', setupTime: '10 min', authType: 'API Key' },
    { id: 'magento', name: 'Magento', category: 'E-commerce', logo: '🟠', description: 'Enterprise-grade sync for Adobe Commerce stores.', status: 'Available', rating: 4.5, users: '10k+', tier: 'API', setupTime: '20 min', authType: 'API Key' },
    { id: 'bigcommerce', name: 'BigCommerce', category: 'E-commerce', logo: '🅱️', description: 'Powerful ecommerce integration for growing brands.', status: 'Available', rating: 4.5, users: '8k+', tier: 'API', setupTime: '15 min', authType: 'OAuth' },
    { id: 'wix', name: 'Wix', category: 'E-commerce', logo: '⚪', description: 'Webhook-based triggers for Wix stores and bookings.', status: 'Available', rating: 4, users: '15k+', tier: 'Webhooks', setupTime: '10 min', authType: 'API Key' },
    
    // Marketing
    { id: 'mailchimp', name: 'Mailchimp', category: 'Marketing', logo: '🐵', description: 'Sync email lists and trigger cross-channel campaigns.', status: 'Available', rating: 5, users: '100k+', tier: 'Native', setupTime: '5 min', authType: 'OAuth' },
    { id: 'hubspot', name: 'HubSpot', category: 'Marketing', logo: '🟠', description: 'Full-stack CRM and marketing automation sync.', status: 'Available', rating: 5, users: '80k+', tier: 'Native', setupTime: '10 min', authType: 'OAuth' },
    { id: 'activecampaign', name: 'ActiveCampaign', category: 'Marketing', logo: '🔄', description: 'Customer experience automation and CRM.', status: 'Available', rating: 5, users: '20k+', tier: 'Native', setupTime: '10 min', authType: 'API Key' },
    { id: 'klaviyo', name: 'Klaviyo', category: 'Marketing', logo: '🟩', description: 'Advanced SMS and email marketing for ecommerce.', status: 'Available', rating: 4.5, users: '25k+', tier: 'API', setupTime: '15 min', authType: 'API Key' },

    // Project Management
    { id: 'asana', name: 'Asana', category: 'Project Mgmt', logo: '📅', description: 'Create tasks from support tickets or messages.', status: 'Available', rating: 5, users: '60k+', tier: 'Native', setupTime: '5 min', authType: 'OAuth' },
    { id: 'trello', name: 'Trello', category: 'Project Mgmt', logo: '🟦', description: 'Move cards based on communication triggers.', status: 'Available', rating: 4.5, users: '50k+', tier: 'Webhooks', setupTime: '10 min', authType: 'OAuth' },
    { id: 'jira', name: 'Jira', category: 'Project Mgmt', logo: '💠', description: 'Log bugs and issues directly from customer chats.', status: 'Available', rating: 4.5, users: '70k+', tier: 'API', setupTime: '20 min', authType: 'API Key' },
    { id: 'monday', name: 'Monday.com', category: 'Project Mgmt', logo: '📊', description: 'Work OS integration for team collaboration.', status: 'Available', rating: 5, users: '30k+', tier: 'Native', setupTime: '10 min', authType: 'OAuth' },

    // Analytics
    { id: 'google_analytics', name: 'Google Analytics', category: 'Analytics', logo: '📈', description: 'Track campaign clicks and conversions.', status: 'Available', rating: 5, users: '1M+', tier: 'Native', setupTime: '5 min', authType: 'OAuth' },
    { id: 'mixpanel', name: 'Mixpanel', category: 'Analytics', logo: '🟣', description: 'Product analytics for user behavior tracking.', status: 'Available', rating: 4.5, users: '20k+', tier: 'API', setupTime: '15 min', authType: 'API Key' },
    { id: 'segment', name: 'Segment', category: 'Analytics', logo: '🟢', description: 'Customer Data Platform (CDP) integration.', status: 'Available', rating: 5, users: '15k+', tier: 'Webhooks', setupTime: '20 min', authType: 'API Key' },

    // Support
    { id: 'zendesk', name: 'Zendesk', category: 'Support', logo: '🎧', description: 'Unified support tickets and customer messaging.', status: 'Available', rating: 5, users: '80k+', tier: 'Native', setupTime: '10 min', authType: 'OAuth' },
    { id: 'freshdesk', name: 'Freshdesk', category: 'Support', logo: '🥬', description: 'Omnichannel customer support helpdesk.', status: 'Available', rating: 5, users: '40k+', tier: 'Native', setupTime: '10 min', authType: 'API Key' },
    { id: 'intercom', name: 'Intercom', category: 'Support', logo: '😄', description: 'Conversational relationship platform.', status: 'Available', rating: 4.5, users: '35k+', tier: 'Webhooks', setupTime: '15 min', authType: 'OAuth' },

    // Finance
    { id: 'zoho_books', name: 'Zoho Books', category: 'Finance', logo: '📚', description: 'Online accounting software for growing businesses.', status: 'Available', rating: 5, users: '25k+', tier: 'Native', setupTime: '10 min', authType: 'OAuth' },
    { id: 'quickbooks', name: 'QuickBooks', category: 'Finance', logo: '📗', description: 'Send invoices and payment reminders via SMS.', status: 'Available', rating: 4.5, users: '100k+', tier: 'Native', setupTime: '10 min', authType: 'OAuth' },
    { id: 'stripe', name: 'Stripe', category: 'Finance', logo: '💳', description: 'Payment processing notifications and alerts.', status: 'Available', rating: 5, users: '200k+', tier: 'Webhooks', setupTime: '15 min', authType: 'API Key' },

    // HR
    { id: 'bamboohr', name: 'BambooHR', category: 'HR', logo: '🎋', description: 'HR software for employee data sync.', status: 'Available', rating: 4.5, users: '12k+', tier: 'API', setupTime: '20 min', authType: 'API Key' },
    { id: 'workday', name: 'Workday', category: 'HR', logo: '☁️', description: 'Enterprise HCM integration.', status: 'Available', rating: 4.5, users: '5k+', tier: 'API', setupTime: '30 min', authType: 'API Key' },
];

const CATEGORIES: Category[] = ['All', 'E-commerce', 'Marketing', 'Project Mgmt', 'Analytics', 'Finance', 'HR', 'Support'];

// --- Components ---

const StatusBadge = ({ status }: { status: Integration['status'] }) => {
    const colors = {
        'Connected': 'bg-green-100 text-green-800 border-green-200',
        'Available': 'bg-blue-50 text-blue-700 border-blue-100',
        'Maintenance': 'bg-orange-100 text-orange-800 border-orange-200',
        'Beta': 'bg-purple-100 text-purple-800 border-purple-200',
    };
    return <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${colors[status]}`}>{status}</span>;
};

const MarketplaceTab = ({ 
    integrations, 
    onSelect 
}: { 
    integrations: Integration[], 
    onSelect: (integration: Integration) => void 
}) => {
    const [selectedCategory, setSelectedCategory] = useState<Category>('All');
    const [searchTerm, setSearchTerm] = useState('');

    const filtered = useMemo(() => {
        return integrations.filter(i => {
            const matchesCat = selectedCategory === 'All' || i.category === selectedCategory;
            const matchesSearch = i.name.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCat && matchesSearch;
        });
    }, [integrations, selectedCategory, searchTerm]);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Filters */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-softPinkBorder shadow-sm">
                <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                                selectedCategory === cat 
                                ? 'bg-vibrantPink text-white shadow-md' 
                                : 'bg-gray-50 text-mediumGray hover:bg-palePink hover:text-charcoal'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="relative w-full md:w-64">
                    <input 
                        type="text" 
                        placeholder="Search integrations..." 
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-offWhite border border-softPinkBorder rounded-lg text-sm focus:outline-none focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink"
                    />
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-2.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map(integration => (
                    <div 
                        key={integration.id} 
                        onClick={() => onSelect(integration)}
                        className="bg-white rounded-xl border border-softPinkBorder p-5 hover:shadow-medium transition-all group flex flex-col h-full cursor-pointer relative overflow-hidden"
                    >
                        {integration.status === 'Connected' && (
                            <div className="absolute top-0 right-0 bg-freshGreen text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg">INSTALLED</div>
                        )}
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-2xl border border-gray-100 group-hover:border-vibrantPink transition-colors">
                                {integration.logo}
                            </div>
                            <StatusBadge status={integration.status} />
                        </div>
                        <h4 className="text-lg font-bold text-charcoal mb-1">{integration.name}</h4>
                        <div className="flex items-center gap-2 mb-3 text-xs text-mediumGray">
                            <span className="bg-gray-100 px-2 py-0.5 rounded">{integration.category}</span>
                            <span>⭐ {integration.rating}</span>
                            <span>👥 {integration.users}</span>
                        </div>
                        <p className="text-xs text-gray-500 mb-4 line-clamp-2 flex-grow">{integration.description}</p>
                        
                        <div className="mt-auto pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                            <span className="text-gray-400">⏱️ {integration.setupTime} setup</span>
                            <span className="font-semibold text-vibrantPink group-hover:underline">View Details →</span>
                        </div>
                    </div>
                ))}
                {filtered.length === 0 && (
                    <div className="col-span-full text-center py-12 text-mediumGray">
                        <div className="text-4xl mb-2">🔍</div>
                        <p>No integrations found matching your search.</p>
                        <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }} className="text-vibrantPink font-bold hover:underline mt-2">Clear Filters</button>
                    </div>
                )}
            </div>
        </div>
    );
};

const IntegrationDetailView = ({ 
    integration, 
    onBack,
    onConnect,
    onDisconnect
}: { 
    integration: Integration, 
    onBack: () => void,
    onConnect: (apiKey?: string) => void,
    onDisconnect: () => void
}) => {
    const [activeTab, setActiveTab] = useState<'Overview' | 'Setup' | 'Workflows'>('Overview');
    const [apiKey, setApiKey] = useState('');
    const [isConnecting, setIsConnecting] = useState(false);
    
    // Workflow Toggles State
    const [workflows, setWorkflows] = useState([
        { id: 1, name: `New Order → Send SMS Confirmation`, active: false },
        { id: 2, name: `New Customer → Add to Mailchimp`, active: false },
        { id: 3, name: `Shipment Updated → WhatsApp Alert`, active: false }
    ]);

    const handleConnectClick = () => {
        setIsConnecting(true);
        setTimeout(() => {
            setIsConnecting(false);
            onConnect(apiKey);
            setActiveTab('Setup'); // Refresh UI
        }, 2000);
    };

    const handleDisconnectClick = () => {
        if(window.confirm(`Are you sure you want to disconnect ${integration.name}?`)) {
            onDisconnect();
        }
    };

    const toggleWorkflow = (id: number) => {
        setWorkflows(prev => prev.map(w => w.id === id ? { ...w, active: !w.active } : w));
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <button onClick={onBack} className="flex items-center gap-2 text-mediumGray hover:text-charcoal mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                Back to Marketplace
            </button>

            {/* Header */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center text-4xl border border-gray-200">
                    {integration.logo}
                </div>
                <div className="flex-grow">
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold text-charcoal">{integration.name}</h2>
                        <StatusBadge status={integration.status} />
                    </div>
                    <p className="text-mediumGray mt-1">{integration.description}</p>
                    <div className="flex gap-4 mt-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1">📂 {integration.category}</span>
                        <span className="flex items-center gap-1">🔗 {integration.tier} Integration</span>
                        <span className="flex items-center gap-1">⭐ {integration.rating}/5</span>
                    </div>
                </div>
                <div>
                    {integration.status === 'Connected' ? (
                        <div className="flex gap-3">
                            <button onClick={handleDisconnectClick} className="px-4 py-2 border border-softRed text-softRed rounded-lg font-semibold hover:bg-red-50 transition-colors">Disconnect</button>
                            <button className="px-4 py-2 bg-palePink text-vibrantPink rounded-lg font-bold border border-vibrantPink">Connected ✅</button>
                        </div>
                    ) : (
                        <button 
                            onClick={() => setActiveTab('Setup')} 
                            className="bg-vibrantPink hover:bg-darkMagenta text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-all transform hover:scale-105"
                        >
                            Connect {integration.name}
                        </button>
                    )}
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-offWhite border-b border-softPinkBorder">
                <nav className="flex space-x-6">
                    {['Overview', 'Setup', 'Workflows'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`py-4 px-2 border-b-2 font-semibold text-sm transition-colors ${activeTab === tab ? 'border-vibrantPink text-vibrantPink' : 'border-transparent text-mediumGray hover:text-charcoal'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Content */}
            <div className="bg-white p-8 rounded-xl border border-softPinkBorder shadow-sm min-h-[400px]">
                {activeTab === 'Overview' && (
                    <div className="space-y-8 max-w-4xl">
                        <section>
                            <h3 className="text-lg font-bold text-charcoal mb-4">About this integration</h3>
                            <p className="text-gray-600 leading-relaxed">
                                The {integration.name} integration allows you to seamlessly connect your {integration.category.toLowerCase()} data with SETU. 
                                Automate workflows, sync contacts in real-time, and trigger omnichannel communications based on events in {integration.name}.
                            </p>
                        </section>
                        
                        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder">
                                <h4 className="font-bold text-charcoal mb-3">Key Features</h4>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li className="flex gap-2">✅ Real-time bi-directional sync</li>
                                    <li className="flex gap-2">✅ Custom field mapping support</li>
                                    <li className="flex gap-2">✅ Event-triggered SMS & WhatsApp</li>
                                    <li className="flex gap-2">✅ Automated contact segmentation</li>
                                </ul>
                            </div>
                            <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder">
                                <h4 className="font-bold text-charcoal mb-3">Popular Use Cases</h4>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li className="flex gap-2">🚀 Send order confirmations automatically</li>
                                    <li className="flex gap-2">👥 Sync new leads to marketing lists</li>
                                    <li className="flex gap-2">🔔 Notify support team of high-priority tickets</li>
                                    <li className="flex gap-2">📊 Log campaign engagement metrics</li>
                                </ul>
                            </div>
                        </section>
                    </div>
                )}

                {activeTab === 'Setup' && (
                    <div className="max-w-2xl mx-auto">
                        <div className="text-center mb-8">
                            <h3 className="text-xl font-bold text-charcoal">Connect {integration.name}</h3>
                            <p className="text-mediumGray mt-2">Follow the steps below to authorize the connection.</p>
                        </div>

                        {integration.status === 'Connected' ? (
                            <div className="text-center py-10 bg-softCream rounded-xl border border-dashed border-freshGreen">
                                <div className="text-5xl mb-4">🎉</div>
                                <h4 className="text-xl font-bold text-charcoal">Successfully Connected!</h4>
                                <p className="text-mediumGray mt-2">Your {integration.name} account is linked and ready to sync.</p>
                                <button onClick={() => setActiveTab('Workflows')} className="mt-6 text-vibrantPink font-bold hover:underline">Configure Workflows →</button>
                            </div>
                        ) : integration.authType === 'OAuth' ? (
                            <div className="space-y-6">
                                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
                                    <div className="flex justify-center items-center gap-4 mb-6">
                                        <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center text-3xl border border-gray-200">🚀</div>
                                        <div className="h-1 w-16 bg-gray-300 rounded-full"></div>
                                        <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center text-3xl border border-gray-200">{integration.logo}</div>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-6">
                                        You will be redirected to <strong>{integration.name}</strong> to grant permissions. 
                                        Once authorized, you will be redirected back to SETU.
                                    </p>
                                    <button 
                                        onClick={handleConnectClick}
                                        disabled={isConnecting}
                                        className="bg-charcoal text-white px-8 py-3 rounded-lg font-bold hover:bg-black transition-all flex items-center gap-2 mx-auto disabled:opacity-70"
                                    >
                                        {isConnecting ? 'Connecting...' : `Log in with ${integration.name}`}
                                    </button>
                                </div>
                                <div className="text-xs text-center text-gray-400">
                                    By connecting, you agree to our Terms of Service and Privacy Policy.
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold text-charcoal mb-2">API Key / Access Token</label>
                                        <input 
                                            type="password" 
                                            value={apiKey}
                                            onChange={e => setApiKey(e.target.value)}
                                            placeholder={`Enter your ${integration.name} API Key`}
                                            className="w-full p-3 border border-softPinkBorder rounded-lg focus:border-vibrantPink outline-none"
                                        />
                                        <p className="text-xs text-mediumGray mt-2">
                                            Found in {integration.name} &gt; Settings &gt; API & Integrations.
                                        </p>
                                    </div>
                                    <button 
                                        onClick={handleConnectClick}
                                        disabled={!apiKey || isConnecting}
                                        className="w-full bg-vibrantPink text-white px-8 py-3 rounded-lg font-bold hover:bg-darkMagenta transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isConnecting ? 'Verifying Key...' : 'Verify & Connect'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'Workflows' && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-charcoal">Pre-built Workflows</h3>
                            <button className="text-vibrantPink font-bold text-sm hover:underline">+ Create Custom Workflow</button>
                        </div>
                        {integration.status !== 'Connected' && (
                            <div className="p-4 bg-veryLightAmber border border-warmAmber rounded-lg text-sm text-amber-800 mb-4">
                                ⚠️ Please connect {integration.name} in the Setup tab to activate workflows.
                            </div>
                        )}
                        <div className="grid grid-cols-1 gap-4">
                            {workflows.map((wf) => (
                                <div key={wf.id} className="border border-gray-200 rounded-lg p-4 hover:border-vibrantPink transition-all flex justify-between items-center bg-gray-50">
                                    <div>
                                        <h4 className="font-bold text-charcoal text-sm">{wf.name}</h4>
                                        <p className="text-xs text-mediumGray mt-1">Triggered when an event occurs in {integration.name}.</p>
                                    </div>
                                    <button 
                                        onClick={() => toggleWorkflow(wf.id)}
                                        disabled={integration.status !== 'Connected'}
                                        className={`px-4 py-1.5 rounded text-xs font-bold transition-colors ${
                                            wf.active 
                                            ? 'bg-freshGreen text-white hover:bg-darkerGreen' 
                                            : 'bg-white border border-gray-300 text-charcoal hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed'
                                        }`}
                                    >
                                        {wf.active ? 'Active' : 'Activate'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const WorkflowBuilderModal = ({ isOpen, onClose, onSave }: { isOpen: boolean, onClose: () => void, onSave: (workflow: any) => void }) => {
    const [steps, setSteps] = useState([
        { id: 1, type: 'trigger', name: 'Trigger: Shopify Order Paid', desc: 'When order status is paid' },
        { id: 2, type: 'condition', name: 'Condition: Value > 5000', desc: 'Filter high value orders' },
        { id: 3, type: 'action', name: 'Action: Send WhatsApp', desc: 'Send order confirmation' }
    ]);

    const addStep = (type: string) => {
        const id = steps.length + 1;
        setSteps([...steps, { id, type, name: `New ${type}`, desc: 'Configure this step' }]);
    };

    const removeStep = (id: number) => {
        setSteps(steps.filter(s => s.id !== id));
    };

    const handleSave = () => {
        onSave({ id: Date.now(), name: 'Custom Workflow', steps });
        onClose();
    };

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white w-full max-w-4xl h-[80vh] rounded-xl shadow-2xl flex flex-col overflow-hidden">
                <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                    <h3 className="font-bold text-lg text-charcoal">Custom Integration Builder</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-charcoal"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
                </div>
                <div className="flex-grow bg-slate-50 p-8 overflow-y-auto">
                    <div className="max-w-2xl mx-auto space-y-8 relative">
                        {/* Vertical Line */}
                        <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-gray-300 -z-10"></div>

                        {steps.map((step, index) => (
                            <div key={step.id} className="flex gap-4 animate-fade-in">
                                <div className={`w-16 h-16 rounded-full border-4 border-white shadow-sm flex items-center justify-center text-2xl z-10 
                                    ${step.type === 'trigger' ? 'bg-blue-100 text-blue-600' : step.type === 'condition' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>
                                    {step.type === 'trigger' ? '⚡' : step.type === 'condition' ? '❓' : '🚀'}
                                </div>
                                <div className="flex-grow bg-white p-5 rounded-lg border border-gray-200 shadow-sm group hover:border-vibrantPink transition-colors">
                                    <div className="flex justify-between mb-2">
                                        <span className={`text-xs font-bold uppercase ${step.type === 'trigger' ? 'text-blue-600' : step.type === 'condition' ? 'text-yellow-600' : 'text-green-600'}`}>{step.type}</span>
                                        <div className="flex gap-2">
                                            <button className="text-gray-400 hover:text-charcoal text-xs font-bold">Edit</button>
                                            {index > 0 && <button onClick={() => removeStep(step.id)} className="text-gray-400 hover:text-softRed text-xs font-bold">Remove</button>}
                                        </div>
                                    </div>
                                    <h4 className="font-bold text-charcoal">{step.name}</h4>
                                    <p className="text-xs text-gray-500 mt-1">{step.desc}</p>
                                </div>
                            </div>
                        ))}

                        {/* Add Step */}
                        <div className="flex justify-center gap-3">
                            <button onClick={() => addStep('condition')} className="bg-white border-2 border-dashed border-gray-300 text-gray-500 px-4 py-2 rounded-full text-xs font-bold hover:border-yellow-400 hover:text-yellow-600 transition-colors">+ Condition</button>
                            <button onClick={() => addStep('action')} className="bg-white border-2 border-dashed border-gray-300 text-gray-500 px-4 py-2 rounded-full text-xs font-bold hover:border-green-400 hover:text-green-600 transition-colors">+ Action</button>
                        </div>
                    </div>
                </div>
                <div className="p-4 border-t border-gray-200 bg-white flex justify-between items-center">
                    <div className="text-xs text-gray-500">Auto-saved</div>
                    <div className="flex gap-3">
                        <button onClick={onClose} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded-lg">Cancel</button>
                        <button onClick={handleSave} className="px-6 py-2 bg-freshGreen text-white font-bold rounded-lg hover:bg-darkerGreen shadow-md">Activate Workflow</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const HealthDashboardTab = ({ connectedIntegrations }: { connectedIntegrations: Integration[] }) => {
    const [logs, setLogs] = useState([
        { id: 1, timestamp: '2024-02-20 14:31:00', platform: 'Shopify', event: 'order.paid', error: 'Rate limit exceeded (429)', status: 'FAILED' },
        { id: 2, timestamp: '2024-02-20 14:32:00', platform: 'Shopify', event: 'order.paid', error: 'Timeout (504)', status: 'FAILED' },
        { id: 3, timestamp: '2024-02-20 14:33:00', platform: 'Mailchimp', event: 'subscribe', error: 'Invalid API Key', status: 'FAILED' },
    ]);
    const [filterPlatform, setFilterPlatform] = useState('All');

    const handleRetry = (id: number) => {
        setLogs(prev => prev.map(log => 
            log.id === id ? { ...log, status: 'RETRYING' } : log
        ));
        setTimeout(() => {
            setLogs(prev => prev.map(log => 
                log.id === id ? { ...log, status: 'SUCCESS', error: '-' } : log
            ));
        }, 1500);
    };

    const filteredLogs = logs.filter(log => filterPlatform === 'All' || log.platform === filterPlatform);

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Health Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <p className="text-xs text-mediumGray uppercase font-bold">Overall Health</p>
                    <div className="flex items-center gap-2 mt-2">
                        <div className="w-3 h-3 bg-freshGreen rounded-full animate-pulse"></div>
                        <span className="text-2xl font-bold text-charcoal">Healthy</span>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <p className="text-xs text-mediumGray uppercase font-bold">Active Integrations</p>
                    <p className="text-2xl font-bold text-charcoal mt-2">{connectedIntegrations.length} / {INTEGRATIONS.length}</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <p className="text-xs text-mediumGray uppercase font-bold">Sync Success Rate</p>
                    <p className="text-2xl font-bold text-freshGreen mt-2">99.2%</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <p className="text-xs text-mediumGray uppercase font-bold">Failed Syncs (24h)</p>
                    <p className="text-2xl font-bold text-softRed mt-2">{logs.filter(l => l.status === 'FAILED').length}</p>
                </div>
            </div>

            {/* Error Logs */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-charcoal text-lg">Integration Error Logs</h3>
                    <div className="flex gap-2">
                        <select 
                            value={filterPlatform} 
                            onChange={e => setFilterPlatform(e.target.value)}
                            className="px-3 py-1.5 text-xs font-bold border rounded hover:bg-gray-50 focus:outline-none"
                        >
                            <option value="All">All Platforms</option>
                            <option value="Shopify">Shopify</option>
                            <option value="Mailchimp">Mailchimp</option>
                        </select>
                        <button className="px-3 py-1.5 text-xs font-bold border rounded hover:bg-gray-50" onClick={() => alert('Exporting logs to CSV...')}>Export CSV</button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-palePink text-charcoal text-xs uppercase">
                            <tr>
                                <th className="p-3">Timestamp</th>
                                <th className="p-3">Platform</th>
                                <th className="p-3">Event</th>
                                <th className="p-3">Error Message</th>
                                <th className="p-3">Status</th>
                                <th className="p-3 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredLogs.map(log => (
                                <tr key={log.id} className="hover:bg-softCream">
                                    <td className="p-3 font-mono text-xs text-gray-500">{log.timestamp}</td>
                                    <td className="p-3 font-semibold">{log.platform}</td>
                                    <td className="p-3">{log.event}</td>
                                    <td className={`p-3 ${log.status === 'FAILED' ? 'text-red-600' : 'text-gray-500'}`}>{log.error}</td>
                                    <td className="p-3">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                            log.status === 'FAILED' ? 'bg-red-100 text-red-800' : 
                                            log.status === 'RETRYING' ? 'bg-yellow-100 text-yellow-800' : 
                                            'bg-green-100 text-green-800'
                                        }`}>
                                            {log.status}
                                        </span>
                                    </td>
                                    <td className="p-3 text-right">
                                        {log.status === 'FAILED' && (
                                            <button onClick={() => handleRetry(log.id)} className="text-vibrantPink hover:underline font-bold text-xs">Retry</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {filteredLogs.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="p-4 text-center text-gray-500">No logs found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- Main Page Component ---

const ThirdPartyIntegrationsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'Marketplace' | 'Health' | 'Builder'>('Marketplace');
    const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
    const [isBuilderOpen, setIsBuilderOpen] = useState(false);
    
    // Manage Global Integration State
    const [integrationsState, setIntegrationsState] = useState<Integration[]>(INTEGRATIONS);

    // Initial connected apps simulation
    useEffect(() => {
        const initialConnected = ['shopify', 'google_analytics'];
        setIntegrationsState(prev => prev.map(i => 
            initialConnected.includes(i.id) ? { ...i, status: 'Connected' } : i
        ));
    }, []);

    const connectedApps = useMemo(() => integrationsState.filter(i => i.status === 'Connected'), [integrationsState]);

    const handleConnect = (apiKey?: string) => {
        if (selectedIntegration) {
            setIntegrationsState(prev => prev.map(i => 
                i.id === selectedIntegration.id ? { ...i, status: 'Connected' } : i
            ));
            // Update selected instance to reflect new status immediately in DetailView
            setSelectedIntegration(prev => prev ? { ...prev, status: 'Connected' } : null);
            alert(`Successfully connected to ${selectedIntegration.name}!`);
        }
    };

    const handleDisconnect = () => {
        if (selectedIntegration) {
            setIntegrationsState(prev => prev.map(i => 
                i.id === selectedIntegration.id ? { ...i, status: 'Available' } : i
            ));
            setSelectedIntegration(prev => prev ? { ...prev, status: 'Available' } : null);
            alert(`Disconnected from ${selectedIntegration.name}.`);
        }
    };

    const handleSaveWorkflow = (workflow: any) => {
        alert("Workflow saved successfully! It will appear in your active workflows.");
    };

    return (
        <div className="min-h-screen">
            {/* Workflow Builder Modal */}
            <WorkflowBuilderModal isOpen={isBuilderOpen} onClose={() => setIsBuilderOpen(false)} onSave={handleSaveWorkflow} />

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-end mb-8 gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-charcoal">Third-Party Integrations</h2>
                    <p className="text-mediumGray mt-1">Connect SETU with 50+ platforms to automate your entire tech stack.</p>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={() => setIsBuilderOpen(true)}
                        className="bg-offWhite text-vibrantPink border border-lightRose font-bold py-2.5 px-5 rounded-lg shadow-subtle hover:bg-palePink transition-colors flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                        Create Workflow
                    </button>
                </div>
            </div>

            {/* Navigation */}
            {!selectedIntegration && (
                <div className="bg-white border-b border-softPinkBorder mb-6 sticky top-0 z-10 rounded-t-lg shadow-sm">
                    <nav className="flex space-x-1 p-1 overflow-x-auto">
                        <button
                            onClick={() => setActiveTab('Marketplace')}
                            className={`px-5 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'Marketplace' ? 'border-vibrantPink text-vibrantPink bg-palePink/20' : 'border-transparent text-mediumGray hover:text-charcoal'}`}
                        >
                            App Marketplace
                        </button>
                        <button
                            onClick={() => setActiveTab('Health')}
                            className={`px-5 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'Health' ? 'border-vibrantPink text-vibrantPink bg-palePink/20' : 'border-transparent text-mediumGray hover:text-charcoal'}`}
                        >
                            Integration Health
                        </button>
                    </nav>
                </div>
            )}

            {/* Content Area */}
            <div className="pb-12">
                {selectedIntegration ? (
                    <IntegrationDetailView 
                        integration={selectedIntegration} 
                        onBack={() => setSelectedIntegration(null)} 
                        onConnect={handleConnect}
                        onDisconnect={handleDisconnect}
                    />
                ) : (
                    <>
                        {activeTab === 'Marketplace' && (
                            <MarketplaceTab 
                                integrations={integrationsState} 
                                onSelect={setSelectedIntegration} 
                            />
                        )}
                        {activeTab === 'Health' && (
                            <HealthDashboardTab connectedIntegrations={connectedApps} />
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default ThirdPartyIntegrationsPage;
