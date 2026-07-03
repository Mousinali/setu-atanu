
import React, { useState, useMemo, useEffect } from 'react';
import Modal from './Modal';

// --- Types & Interfaces ---
interface ApiKey {
    id: string;
    name: string;
    prefix: string;
    environment: 'Production' | 'Staging' | 'Development';
    status: 'Active' | 'Inactive' | 'Rotated';
    channels: string[];
    createdDate: string;
    lastUsed: string;
    expiryDate: string;
    rateLimitTier: 'Starter' | 'Professional' | 'Enterprise' | 'Custom';
}

interface Webhook {
    id: string;
    url: string;
    events: string[];
    status: 'Active' | 'Failed' | 'Disabled';
    successRate: number;
    lastTriggered: string;
    secret: string;
}

// --- Mock Data ---
const MOCK_KEYS: ApiKey[] = [
    { id: 'key_prod_01', name: 'E-commerce Backend', prefix: 'sk_prod_...', environment: 'Production', status: 'Active', channels: ['SMS', 'WhatsApp'], createdDate: '2024-01-10', lastUsed: 'Just now', expiryDate: '2025-01-10', rateLimitTier: 'Enterprise' },
    { id: 'key_dev_01', name: 'Mobile App Dev', prefix: 'sk_dev_...', environment: 'Development', status: 'Active', channels: ['All'], createdDate: '2024-05-15', lastUsed: '2 hours ago', expiryDate: '2024-11-15', rateLimitTier: 'Starter' },
    { id: 'key_prod_02', name: 'Legacy CRM Integration', prefix: 'sk_prod_...', environment: 'Production', status: 'Rotated', channels: ['SMS'], createdDate: '2023-06-01', lastUsed: '2024-01-09', expiryDate: '2024-01-09', rateLimitTier: 'Professional' },
];

const MOCK_WEBHOOKS: Webhook[] = [
    { id: 'wh_01', url: 'https://api.myshop.com/webhooks/sms-delivery', events: ['sms.delivered', 'sms.failed'], status: 'Active', successRate: 99.8, lastTriggered: '1 min ago', secret: 'whsec_...' },
    { id: 'wh_02', url: 'https://crm.myshop.com/webhooks/whatsapp-inbound', events: ['whatsapp.message'], status: 'Failed', successRate: 45.2, lastTriggered: '10 mins ago', secret: 'whsec_...' },
];

const AVAILABLE_WEBHOOK_EVENTS = {
    'SMS': ['sms.sent', 'sms.delivered', 'sms.failed'],
    'WhatsApp': ['whatsapp.sent', 'whatsapp.delivered', 'whatsapp.read', 'whatsapp.message', 'whatsapp.template_update'],
    'RCS': ['rcs.sent', 'rcs.delivered', 'rcs.read', 'rcs.response'],
    'Voice': ['voice.initiated', 'voice.ringing', 'voice.answered', 'voice.completed', 'voice.dtmf'],
    'System': ['balance.low', 'template.approved', 'template.rejected']
};

const TEST_PAYLOADS: Record<string, object> = {
    'sms.delivered': {
        id: "evt_1001",
        object: "event",
        type: "sms.delivered",
        created_at: new Date().toISOString(),
        data: {
            id: "msg_sms_123",
            recipient: "919876543210",
            status: "delivered",
            delivery_time: new Date().toISOString()
        }
    },
    'sms.failed': {
        id: "evt_1002",
        object: "event",
        type: "sms.failed",
        created_at: new Date().toISOString(),
        data: {
            id: "msg_sms_124",
            recipient: "919876543210",
            status: "failed",
            error_code: "27",
            error_reason: "Absent Subscriber"
        }
    },
    'whatsapp.message': {
        id: "evt_wa_2001",
        object: "event",
        type: "whatsapp.message",
        created_at: new Date().toISOString(),
        data: {
            id: "wam_123456",
            from: "919988776655",
            type: "text",
            text: { body: "Hello, I need help with my order." },
            timestamp: Math.floor(Date.now() / 1000)
        }
    },
    'balance.low': {
        id: "evt_sys_3001",
        object: "event",
        type: "balance.low",
        created_at: new Date().toISOString(),
        data: {
            current_balance: 45.00,
            threshold: 100.00,
            currency: "INR"
        }
    }
};

const SDK_SNIPPETS: Record<string, string> = {
    'Node.js': `npm install @setu/sdk\n\nconst setu = require('@setu/sdk')('YOUR_API_KEY');\n\nsetu.sms.send({\n  to: '+919876543210',\n  message: 'Hello World'\n}).then(console.log);`,
    'Python': `pip install setu-python\n\nimport setu\nclient = setu.Client('YOUR_API_KEY')\n\nresponse = client.sms.send(\n    to='+919876543210',\n    message='Hello World'\n)\nprint(response)`,
    'Java': `// Maven: com.setu:sdk:1.0.0\n\nSetuClient client = new SetuClient("YOUR_API_KEY");\nSmsResponse response = client.sms().send(\n    "+919876543210",\n    "Hello World"\n);\nSystem.out.println(response);`,
    'PHP': `composer require setu/sdk\n\n$client = new Setu\\Client('YOUR_API_KEY');\n$response = $client->sms->send([\n    'to' => '+919876543210',\n    'message' => 'Hello World'\n]);`,
    'Go': `go get github.com/setu/sdk-go\n\nclient := setu.NewClient("YOUR_API_KEY")\nresp, err := client.SMS.Send(context.Background(), &setu.SMSRequest{\n    To:      "+919876543210",\n    Message: "Hello World",\n})`,
    'Ruby': `gem install setu-ruby\n\nrequire 'setu'\nclient = Setu::Client.new(api_key: 'YOUR_API_KEY')\nclient.sms.send(to: '+919876543210', message: 'Hello World')`,
    'C#': `Install-Package Setu.SDK\n\nvar client = new SetuClient("YOUR_API_KEY");\nvar response = await client.Sms.SendAsync(new SmsRequest\n{\n    To = "+919876543210",\n    Message = "Hello World"\n});`
};

const SECURITY_CHECKLIST = [
    { title: 'Use Environment-Specific Keys', desc: 'Never use Production keys in Development.', status: true },
    { title: 'IP Whitelisting Enabled', desc: 'Restrict API access to your server IPs.', status: true },
    { title: 'Key Rotation Policy', desc: 'Rotate keys every 90 days.', status: false },
    { title: 'Least Privilege Access', desc: 'Limit keys to only required channels.', status: true },
    { title: 'Secure Storage', desc: 'Do not commit keys to GitHub/Version Control.', status: true },
];

interface ApiKeysManagementPageProps {
    initialTab?: 'dashboard' | 'keys' | 'webhooks' | 'sdks' | 'security' | 'support';
}

const ApiKeysManagementPage: React.FC<ApiKeysManagementPageProps> = ({ initialTab = 'dashboard' }) => {
    const [activeTab, setActiveTab] = useState(initialTab);
    const [keys, setKeys] = useState(MOCK_KEYS);
    const [webhooks, setWebhooks] = useState(MOCK_WEBHOOKS);
    
    // Key Modals State
    const [isCreateKeyModalOpen, setIsCreateKeyModalOpen] = useState(false);
    const [isRotateModalOpen, setIsRotateModalOpen] = useState(false);
    const [selectedKey, setSelectedKey] = useState<ApiKey | null>(null);
    const [isEditMode, setIsEditMode] = useState(false);

    // Webhook Modal State
    const [isWebhookModalOpen, setIsWebhookModalOpen] = useState(false);
    const [editingWebhook, setEditingWebhook] = useState<Webhook | null>(null);
    const [webhookForm, setWebhookForm] = useState({
        url: '',
        events: [] as string[],
        status: 'Active' as Webhook['status']
    });

    // Test Webhook Modal State
    const [isTestModalOpen, setIsTestModalOpen] = useState(false);
    const [testWebhook, setTestWebhook] = useState<Webhook | null>(null);
    const [testEventType, setTestEventType] = useState('sms.delivered');
    const [testPayload, setTestPayload] = useState('');
    const [testStatus, setTestStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [testResponse, setTestResponse] = useState<{ code: number, body: string } | null>(null);

    // --- Form State for Create Key ---
    const initialKeyForm = {
        name: '',
        environment: 'Development',
        channels: { SMS: true, WhatsApp: false, RCS: false, Voice: false, Email: false },
        permissions: { View: true, Create: true, Edit: false, Delete: false },
        rateLimit: 'Starter',
        ipWhitelist: '',
        expiry: '90'
    };
    const [newKeyForm, setNewKeyForm] = useState(initialKeyForm);

    // --- Key Handlers ---
    const handleOpenCreateKeyModal = () => {
        setSelectedKey(null);
        setIsEditMode(false);
        setNewKeyForm(initialKeyForm);
        setIsCreateKeyModalOpen(true);
    };

    const handleOpenEditKeyModal = (key: ApiKey) => {
        setSelectedKey(key);
        setIsEditMode(true);
        // Populate form with existing key data
        setNewKeyForm({
            name: key.name,
            environment: key.environment,
            // Map channels array back to boolean object
            channels: {
                SMS: key.channels.includes('SMS') || key.channels.includes('All'),
                WhatsApp: key.channels.includes('WhatsApp') || key.channels.includes('All'),
                RCS: key.channels.includes('RCS') || key.channels.includes('All'),
                Voice: key.channels.includes('Voice') || key.channels.includes('All'),
                Email: key.channels.includes('Email') || key.channels.includes('All'),
            },
            permissions: { View: true, Create: true, Edit: false, Delete: false }, // Mock permissions
            rateLimit: key.rateLimitTier,
            ipWhitelist: '192.168.1.10', // Mock IP
            expiry: '90' // Default
        });
        setIsCreateKeyModalOpen(true);
    };

    const handleSaveKey = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (isEditMode && selectedKey) {
            // Edit existing key
            setKeys(prev => prev.map(k => k.id === selectedKey.id ? {
                ...k,
                name: newKeyForm.name,
                environment: newKeyForm.environment as any,
                rateLimitTier: newKeyForm.rateLimit as any,
                channels: Object.keys(newKeyForm.channels).filter(key => (newKeyForm.channels as any)[key])
            } : k));
        } else {
            // Create new key
            const newKey: ApiKey = {
                id: `key_${newKeyForm.environment.toLowerCase().slice(0,3)}_${Date.now()}`,
                name: newKeyForm.name,
                prefix: `sk_${newKeyForm.environment.toLowerCase().slice(0,3)}_...`,
                environment: newKeyForm.environment as any,
                status: 'Active',
                channels: Object.keys(newKeyForm.channels).filter(k => (newKeyForm.channels as any)[k]),
                createdDate: new Date().toISOString().split('T')[0],
                lastUsed: 'Never',
                expiryDate: new Date(Date.now() + parseInt(newKeyForm.expiry) * 86400000).toISOString().split('T')[0],
                rateLimitTier: newKeyForm.rateLimit as any
            };
            setKeys([newKey, ...keys]);
        }
        setIsCreateKeyModalOpen(false);
    };

    const handleRotation = () => {
        if(selectedKey) {
            setKeys(keys.map(k => k.id === selectedKey.id ? { ...k, status: 'Rotated' } : k));
            // Simulate adding new key
            const rotatedKey: ApiKey = {
                ...selectedKey,
                id: `key_${selectedKey.environment.toLowerCase().slice(0,3)}_${Date.now()}`,
                prefix: `sk_${selectedKey.environment.toLowerCase().slice(0,3)}_NEW...`,
                status: 'Active',
                createdDate: new Date().toISOString().split('T')[0],
                lastUsed: 'Never',
                expiryDate: new Date(Date.now() + 90 * 86400000).toISOString().split('T')[0]
            };
            setKeys([rotatedKey, ...keys]);
            setIsRotateModalOpen(false);
            setSelectedKey(null);
        }
    };

    // --- Webhook Handlers ---
    const handleOpenWebhookModal = (webhook?: Webhook) => {
        if (webhook) {
            setEditingWebhook(webhook);
            setWebhookForm({
                url: webhook.url,
                events: webhook.events,
                status: webhook.status
            });
        } else {
            setEditingWebhook(null);
            setWebhookForm({
                url: '',
                events: [],
                status: 'Active'
            });
        }
        setIsWebhookModalOpen(true);
    };

    const handleSaveWebhook = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingWebhook) {
            // Update
            setWebhooks(prev => prev.map(wh => wh.id === editingWebhook.id ? {
                ...wh,
                url: webhookForm.url,
                events: webhookForm.events,
                status: webhookForm.status
            } : wh));
        } else {
            // Create
            const newWebhook: Webhook = {
                id: `wh_${Date.now()}`,
                url: webhookForm.url,
                events: webhookForm.events,
                status: webhookForm.status,
                successRate: 100,
                lastTriggered: 'Never',
                secret: `whsec_${Math.random().toString(36).substr(2, 10)}`
            };
            setWebhooks(prev => [newWebhook, ...prev]);
        }
        setIsWebhookModalOpen(false);
    };

    const handleDeleteWebhook = (id: string) => {
        if (window.confirm('Are you sure you want to delete this webhook endpoint?')) {
            setWebhooks(prev => prev.filter(wh => wh.id !== id));
        }
    };

    const toggleWebhookEvent = (event: string) => {
        setWebhookForm(prev => {
            const events = prev.events.includes(event)
                ? prev.events.filter(e => e !== event)
                : [...prev.events, event];
            return { ...prev, events };
        });
    };

    // --- Test Webhook Handlers ---
    const handleOpenTestModal = (webhook: Webhook) => {
        setTestWebhook(webhook);
        const initialEvent = webhook.events[0] || 'sms.delivered';
        setTestEventType(initialEvent);
        setTestPayload(JSON.stringify(TEST_PAYLOADS[initialEvent] || TEST_PAYLOADS['sms.delivered'], null, 2));
        setTestStatus('idle');
        setTestResponse(null);
        setIsTestModalOpen(true);
    };

    const handleTestEventChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const type = e.target.value;
        setTestEventType(type);
        setTestPayload(JSON.stringify(TEST_PAYLOADS[type] || { event: type, data: {} }, null, 2));
    };

    const executeTest = () => {
        setTestStatus('sending');
        setTestResponse(null);
        
        // Simulate API call delay
        setTimeout(() => {
            // 90% chance of success for demo purposes
            const isSuccess = Math.random() > 0.1;
            setTestStatus(isSuccess ? 'success' : 'error');
            setTestResponse({
                code: isSuccess ? 200 : 500,
                body: isSuccess 
                    ? JSON.stringify({ success: true, message: "Event received successfully" }, null, 2)
                    : "Internal Server Error: Connection timed out"
            });
        }, 1500);
    };

    // --- Sub-Components ---

    const DashboardTab = () => (
        <div className="space-y-6 animate-fade-in">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-mediumGray">Active API Keys</p>
                            <h3 className="text-2xl font-bold text-charcoal">{keys.filter(k => k.status === 'Active').length}</h3>
                        </div>
                        <div className="p-2 bg-freshGreen/10 rounded-lg text-freshGreen"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg></div>
                    </div>
                    <p className="text-xs text-mediumGray mt-2">🔑 2 Production, 1 Dev</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-mediumGray">API Requests (24h)</p>
                            <h3 className="text-2xl font-bold text-charcoal">1.24M</h3>
                        </div>
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg></div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-3">
                        <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    <p className="text-xs text-right text-mediumGray mt-1">65% of daily quota</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-mediumGray">Success Rate</p>
                            <h3 className="text-2xl font-bold text-freshGreen">99.8%</h3>
                        </div>
                        <div className="p-2 bg-green-50 rounded-lg text-freshGreen"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
                    </div>
                    <p className="text-xs text-mediumGray mt-2">Avg Latency: 145ms ⚡</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-mediumGray">Security Alerts</p>
                            <h3 className="text-2xl font-bold text-softRed">1</h3>
                        </div>
                        <div className="p-2 bg-red-50 rounded-lg text-softRed"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg></div>
                    </div>
                    <p className="text-xs text-softRed mt-2 font-semibold">⚠️ Webhook Failure Rate High</p>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-4 p-4 bg-softCream border border-dashed border-softPinkBorder rounded-lg">
                <h4 className="font-bold text-charcoal self-center mr-4">Quick Actions:</h4>
                <button onClick={handleOpenCreateKeyModal} className="bg-white border border-softPinkBorder text-vibrantPink px-4 py-2 rounded-lg text-sm font-semibold hover:bg-palePink transition-colors">+ Create New Key</button>
                <button onClick={() => setActiveTab('webhooks')} className="bg-white border border-softPinkBorder text-charcoal px-4 py-2 rounded-lg text-sm font-semibold hover:bg-palePink transition-colors">Manage Webhooks</button>
                <button onClick={() => setActiveTab('sdks')} className="bg-white border border-softPinkBorder text-charcoal px-4 py-2 rounded-lg text-sm font-semibold hover:bg-palePink transition-colors">Download SDKs</button>
            </div>

            {/* Recent Keys Table */}
            <div className="bg-white rounded-xl border border-softPinkBorder shadow-subtle overflow-hidden">
                <div className="p-4 border-b border-softPinkBorder bg-palePink flex justify-between items-center">
                    <h3 className="font-bold text-charcoal">Active API Keys</h3>
                    <button onClick={() => setActiveTab('keys')} className="text-xs text-vibrantPink font-bold hover:underline">View All</button>
                </div>
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-mediumGray font-semibold border-b border-gray-200">
                        <tr>
                            <th className="p-3">Name</th>
                            <th className="p-3">Environment</th>
                            <th className="p-3">Prefix</th>
                            <th className="p-3">Channels</th>
                            <th className="p-3">Last Used</th>
                            <th className="p-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {keys.filter(k => k.status === 'Active').map(key => (
                            <tr key={key.id} className="hover:bg-softCream">
                                <td className="p-3 font-medium text-charcoal">{key.name}</td>
                                <td className="p-3">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${key.environment === 'Production' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                        {key.environment}
                                    </span>
                                </td>
                                <td className="p-3 font-mono text-gray-500">{key.prefix}</td>
                                <td className="p-3 text-xs text-gray-600">{key.channels.join(', ')}</td>
                                <td className="p-3 text-gray-600">{key.lastUsed}</td>
                                <td className="p-3 text-right">
                                    <button onClick={() => { setSelectedKey(key); setIsRotateModalOpen(true); }} className="text-vibrantPink hover:text-darkMagenta font-medium text-xs">Rotate</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const KeysTab = () => (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-charcoal">API Keys Management</h3>
                <button onClick={handleOpenCreateKeyModal} className="bg-vibrantPink text-white px-4 py-2 rounded-lg font-bold shadow-md hover:bg-darkMagenta transition-colors">+ Generate New Key</button>
            </div>

            <div className="bg-white rounded-xl border border-softPinkBorder shadow-subtle overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-palePink text-charcoal font-semibold uppercase text-xs">
                        <tr>
                            <th className="p-4">Status</th>
                            <th className="p-4">Key Details</th>
                            <th className="p-4">Environment</th>
                            <th className="p-4">Permissions</th>
                            <th className="p-4">Rate Limit</th>
                            <th className="p-4">Expiry</th>
                            <th className="p-4 text-right">Controls</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-softPinkBorder">
                        {keys.map(key => (
                            <tr key={key.id} className={`hover:bg-softCream transition-colors ${key.status === 'Rotated' ? 'bg-gray-50 opacity-60' : 'bg-white'}`}>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold border ${
                                        key.status === 'Active' ? 'bg-green-100 text-green-800 border-green-200' : 
                                        key.status === 'Inactive' ? 'bg-red-100 text-red-800 border-red-200' :
                                        'bg-gray-200 text-gray-600 border-gray-300'
                                    }`}>
                                        {key.status === 'Active' ? '✅ Active' : key.status === 'Inactive' ? '❌ Inactive' : '🔄 Rotated'}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="font-bold text-charcoal">{key.name}</div>
                                    <div className="font-mono text-xs text-mediumGray mt-1 bg-gray-100 p-1 rounded inline-block">{key.prefix}</div>
                                </td>
                                <td className="p-4">
                                    <span className={`text-xs font-semibold ${key.environment === 'Production' ? 'text-red-600' : 'text-freshGreen'}`}>
                                        {key.environment === 'Production' ? '🚀 Production' : '🛠️ ' + key.environment}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex flex-wrap gap-1">
                                        {key.channels.map(c => <span key={c} className="px-1.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] rounded border border-blue-100">{c}</span>)}
                                    </div>
                                </td>
                                <td className="p-4 text-xs font-medium text-charcoal">{key.rateLimitTier}</td>
                                <td className="p-4 text-xs text-mediumGray">{key.expiryDate}</td>
                                <td className="p-4 text-right space-x-3">
                                    <button 
                                        onClick={() => handleOpenEditKeyModal(key)}
                                        className="text-gray-500 hover:text-charcoal font-medium text-xs hover:underline"
                                    >
                                        Edit
                                    </button>
                                    {key.status === 'Active' && (
                                        <button onClick={() => { setSelectedKey(key); setIsRotateModalOpen(true); }} className="text-vibrantPink hover:text-darkMagenta font-bold text-xs flex items-center gap-1 inline-flex">
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                                            Rotate
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const WebhooksTab = () => (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold text-charcoal">Webhook Management</h3>
                    <p className="text-sm text-mediumGray">Real-time event notifications for your application.</p>
                </div>
                <button 
                    onClick={() => handleOpenWebhookModal()}
                    className="bg-vibrantPink text-white px-4 py-2 rounded-lg font-bold shadow-md hover:bg-darkMagenta transition-colors"
                >
                    + Add Endpoint
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {webhooks.map(wh => (
                    <div key={wh.id} className="bg-white p-5 rounded-xl border border-softPinkBorder shadow-subtle flex flex-col md:flex-row justify-between items-center gap-4 group hover:border-vibrantPink transition-all">
                        <div className="flex-grow">
                            <div className="flex items-center gap-3 mb-2">
                                <span className={`w-3 h-3 rounded-full ${wh.status === 'Active' ? 'bg-freshGreen' : wh.status === 'Disabled' ? 'bg-gray-400' : 'bg-softRed'}`}></span>
                                <h4 className="font-bold text-charcoal font-mono text-sm break-all">{wh.url}</h4>
                                <span className={`text-[10px] px-2 py-0.5 rounded border ${wh.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : wh.status === 'Disabled' ? 'bg-gray-100 text-gray-600 border-gray-300' : 'bg-red-50 text-red-700 border-red-200'}`}>{wh.status}</span>
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                {wh.events.slice(0, 5).map(ev => <span key={ev} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded font-medium">{ev}</span>)}
                                {wh.events.length > 5 && <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded font-medium">+{wh.events.length - 5} more</span>}
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-1 min-w-[150px]">
                            <p className="text-xs text-mediumGray">Success Rate</p>
                            <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                                <div className={`h-2 rounded-full ${wh.successRate > 90 ? 'bg-freshGreen' : 'bg-softRed'}`} style={{ width: `${wh.successRate}%` }}></div>
                            </div>
                            <p className="text-xs font-bold text-charcoal">{wh.successRate}%</p>
                            <p className="text-[10px] text-gray-400">Last triggered: {wh.lastTriggered}</p>
                        </div>
                        <div className="flex gap-2 border-l border-gray-200 pl-4">
                            <button 
                                onClick={() => handleOpenTestModal(wh)}
                                className="p-2 hover:bg-blue-50 rounded text-mediumGray hover:text-blue-600" title="Test Webhook"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </button>
                            <button 
                                onClick={() => handleOpenWebhookModal(wh)}
                                className="p-2 hover:bg-palePink rounded text-mediumGray hover:text-vibrantPink" title="Edit Webhook"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>
                            </button>
                            <button 
                                onClick={() => handleDeleteWebhook(wh.id)}
                                className="p-2 hover:bg-red-50 rounded text-mediumGray hover:text-softRed" title="Delete Webhook"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                        </div>
                    </div>
                ))}
                {webhooks.length === 0 && <p className="text-center text-gray-500 py-8">No webhook endpoints configured.</p>}
            </div>
            
            <div className="bg-softCream p-4 rounded-lg border border-dashed border-lightRose">
                <h4 className="font-bold text-charcoal mb-2">Webhook Security</h4>
                <p className="text-sm text-mediumGray mb-2">All webhooks are signed with a HMAC SHA-256 signature. Verify <code>X-Setu-Signature</code> header.</p>
                <code className="block bg-charcoal text-white p-3 rounded text-xs font-mono">
                    const signature = req.headers['x-setu-signature'];<br/>
                    const expected = crypto.createHmac('sha256', SECRET).update(body).digest('hex');
                </code>
            </div>
        </div>
    );

    const SdksTab = () => {
        const [activeLang, setActiveLang] = useState('Node.js');
        return (
            <div className="space-y-6 animate-fade-in">
                <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-charcoal">SDKs & Integration Guides</h3>
                    <p className="text-sm text-mediumGray">Official libraries for seamless integration.</p>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2">
                    {Object.keys(SDK_SNIPPETS).map(lang => (
                        <button 
                            key={lang} 
                            onClick={() => setActiveLang(lang)}
                            className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors whitespace-nowrap ${activeLang === lang ? 'bg-charcoal text-white shadow-lg' : 'bg-white border border-softPinkBorder text-mediumGray hover:bg-palePink hover:text-charcoal'}`}
                        >
                            {lang}
                        </button>
                    ))}
                </div>

                <div className="bg-charcoal rounded-xl shadow-lg overflow-hidden border border-gray-700">
                    <div className="bg-black/30 px-4 py-2 flex justify-between items-center">
                        <span className="text-gray-300 text-xs font-mono">{activeLang} Example</span>
                        <button className="text-xs text-vibrantPink hover:text-white transition-colors">Copy Code</button>
                    </div>
                    <pre className="p-6 text-sm font-mono text-green-400 overflow-x-auto">
                        {SDK_SNIPPETS[activeLang]}
                    </pre>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <a href="#" className="p-4 bg-white border border-softPinkBorder rounded-lg hover:shadow-md transition-all group">
                        <h4 className="font-bold text-charcoal group-hover:text-vibrantPink">📚 API Reference</h4>
                        <p className="text-xs text-mediumGray mt-1">Complete REST API endpoints documentation.</p>
                    </a>
                    <a href="#" className="p-4 bg-white border border-softPinkBorder rounded-lg hover:shadow-md transition-all group">
                        <h4 className="font-bold text-charcoal group-hover:text-vibrantPink">🐙 GitHub Repos</h4>
                        <p className="text-xs text-mediumGray mt-1">Source code, issues, and contributions.</p>
                    </a>
                    <a href="#" className="p-4 bg-white border border-softPinkBorder rounded-lg hover:shadow-md transition-all group">
                        <h4 className="font-bold text-charcoal group-hover:text-vibrantPink">🎮 Postman Collection</h4>
                        <p className="text-xs text-mediumGray mt-1">Download and test APIs instantly.</p>
                    </a>
                </div>
            </div>
        );
    };

    const SecurityTab = () => (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="text-xl font-bold text-charcoal mb-4">Security Checklist & Best Practices</h3>
                <div className="space-y-4">
                    {SECURITY_CHECKLIST.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                            <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${item.status ? 'bg-freshGreen text-white' : 'bg-gray-200 text-gray-400'}`}>
                                {item.status ? '✓' : '○'}
                            </div>
                            <div>
                                <h4 className={`font-bold text-sm ${item.status ? 'text-charcoal' : 'text-mediumGray'}`}>{item.title}</h4>
                                <p className="text-xs text-gray-500">{item.desc}</p>
                            </div>
                            {item.status ? (
                                <span className="ml-auto text-[10px] font-bold text-freshGreen bg-green-50 px-2 py-1 rounded">PASS</span>
                            ) : (
                                <button className="ml-auto text-xs font-bold text-vibrantPink hover:underline">Fix Now</button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-veryLightGreen p-5 rounded-xl border border-freshGreen/30">
                    <h4 className="font-bold text-freshGreen mb-3">✅ DO's</h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
                        <li>Rotate keys periodically (at least every 90 days).</li>
                        <li>Use IP whitelisting for server-side API keys.</li>
                        <li>Store keys in environment variables, not code.</li>
                        <li>Use separate keys for Dev, Staging, and Prod.</li>
                    </ul>
                </div>
                <div className="bg-veryLightRed p-5 rounded-xl border border-softRed/30">
                    <h4 className="font-bold text-softRed mb-3">❌ DON'Ts</h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
                        <li>Do not commit keys to version control (Git).</li>
                        <li>Do not share keys via email or chat.</li>
                        <li>Do not use the same key for multiple apps.</li>
                        <li>Do not expose secret keys in client-side code.</li>
                    </ul>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-charcoal">Developer Console</h2>
                    <p className="text-mediumGray mt-1">Manage API keys, webhooks, and integration settings.</p>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="bg-offWhite border-b border-softPinkBorder mb-6 overflow-x-auto">
                <nav className="flex space-x-1 min-w-max">
                    {[
                        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
                        { id: 'keys', label: 'API Keys', icon: '🔑' },
                        { id: 'webhooks', label: 'Webhooks', icon: '🪝' },
                        { id: 'sdks', label: 'SDKs & Docs', icon: '📦' },
                        { id: 'security', label: 'Security', icon: '🔐' },
                        { id: 'support', label: 'Support', icon: '🆘' },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`py-3 px-5 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                                activeTab === tab.id
                                    ? 'border-vibrantPink text-vibrantPink bg-palePink/20'
                                    : 'border-transparent text-mediumGray hover:text-charcoal hover:bg-gray-50'
                            }`}
                        >
                            <span>{tab.icon}</span> {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Main Content */}
            <main className="pb-12">
                {activeTab === 'dashboard' && <DashboardTab />}
                {activeTab === 'keys' && <KeysTab />}
                {activeTab === 'webhooks' && <WebhooksTab />}
                {activeTab === 'sdks' && <SdksTab />}
                {activeTab === 'security' && <SecurityTab />}
                {activeTab === 'support' && (
                    <div className="text-center py-12 bg-white rounded-xl border border-softPinkBorder shadow-subtle">
                        <div className="text-4xl mb-4">👨‍💻</div>
                        <h3 className="text-xl font-bold text-charcoal mb-2">Need Integration Help?</h3>
                        <p className="text-mediumGray mb-6">Our engineering team is available 24/7 for API support.</p>
                        <div className="flex justify-center gap-4">
                            <button className="bg-charcoal text-white px-6 py-2 rounded-lg font-bold hover:bg-black">Contact Support</button>
                            <button className="bg-white border border-gray-300 text-charcoal px-6 py-2 rounded-lg font-bold hover:bg-gray-50">Join Discord Community</button>
                        </div>
                    </div>
                )}
            </main>

            {/* Create Key Modal */}
            <Modal isOpen={isCreateKeyModalOpen} onClose={() => setIsCreateKeyModalOpen(false)} title={isEditMode ? "Edit API Key" : "Generate New API Key"}>
                <form onSubmit={handleSaveKey} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-charcoal uppercase mb-1">Application Name</label>
                            <input type="text" required value={newKeyForm.name} onChange={e => setNewKeyForm({...newKeyForm, name: e.target.value})} className="w-full p-2 border border-softPinkBorder rounded bg-offWhite focus:border-vibrantPink outline-none" placeholder="e.g. Production Backend" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-charcoal uppercase mb-1">Environment</label>
                            <select value={newKeyForm.environment} onChange={e => setNewKeyForm({...newKeyForm, environment: e.target.value})} className="w-full p-2 border border-softPinkBorder rounded bg-offWhite focus:border-vibrantPink outline-none">
                                <option>Development</option><option>Staging</option><option>Production</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-charcoal uppercase mb-2">Channel Access</label>
                        <div className="grid grid-cols-2 gap-2">
                            {Object.keys(newKeyForm.channels).map(channel => (
                                <label key={channel} className="flex items-center space-x-2 cursor-pointer bg-white p-2 rounded border border-gray-200">
                                    <input type="checkbox" checked={(newKeyForm.channels as any)[channel]} onChange={e => setNewKeyForm({...newKeyForm, channels: {...newKeyForm.channels, [channel]: e.target.checked}})} className="accent-vibrantPink" />
                                    <span className="text-sm text-charcoal">{channel}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-charcoal uppercase mb-2">Permissions</label>
                        <div className="flex gap-4">
                            {Object.keys(newKeyForm.permissions).map(perm => (
                                <label key={perm} className="flex items-center space-x-1 cursor-pointer">
                                    <input type="checkbox" checked={(newKeyForm.permissions as any)[perm]} onChange={e => setNewKeyForm({...newKeyForm, permissions: {...newKeyForm.permissions, [perm]: e.target.checked}})} className="accent-vibrantPink" />
                                    <span className="text-xs text-charcoal">{perm}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-charcoal uppercase mb-1">Rate Limit Tier</label>
                            <select value={newKeyForm.rateLimit} onChange={e => setNewKeyForm({...newKeyForm, rateLimit: e.target.value})} className="w-full p-2 border border-softPinkBorder rounded bg-offWhite focus:border-vibrantPink outline-none">
                                <option>Starter (10 TPS)</option><option>Professional (50 TPS)</option><option>Enterprise (500 TPS)</option><option>Custom</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-charcoal uppercase mb-1">Key Expiration</label>
                            <select value={newKeyForm.expiry} onChange={e => setNewKeyForm({...newKeyForm, expiry: e.target.value})} className="w-full p-2 border border-softPinkBorder rounded bg-offWhite focus:border-vibrantPink outline-none">
                                <option value="30">30 Days</option><option value="90">90 Days</option><option value="365">1 Year</option><option value="-1">Never (Not Recommended)</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-charcoal uppercase mb-1">IP Whitelist (Optional)</label>
                        <input type="text" value={newKeyForm.ipWhitelist} onChange={e => setNewKeyForm({...newKeyForm, ipWhitelist: e.target.value})} className="w-full p-2 border border-softPinkBorder rounded bg-offWhite focus:border-vibrantPink outline-none font-mono text-xs" placeholder="e.g. 192.168.1.1, 10.0.0.0/24" />
                        <p className="text-[10px] text-gray-500 mt-1">Comma separated IPs or CIDR blocks.</p>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={() => setIsCreateKeyModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-semibold">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-vibrantPink text-white rounded-lg text-sm font-bold hover:bg-darkMagenta shadow-lg">{isEditMode ? 'Update Key' : 'Generate Key'}</button>
                    </div>
                </form>
            </Modal>

            {/* Webhook Modal */}
            <Modal isOpen={isWebhookModalOpen} onClose={() => setIsWebhookModalOpen(false)} title={editingWebhook ? "Edit Webhook Endpoint" : "Add New Webhook Endpoint"}>
                <form onSubmit={handleSaveWebhook} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    <div>
                        <label className="block text-xs font-bold text-charcoal uppercase mb-1">Endpoint URL</label>
                        <input 
                            type="url" 
                            required 
                            value={webhookForm.url} 
                            onChange={e => setWebhookForm({...webhookForm, url: e.target.value})} 
                            className="w-full p-2 border border-softPinkBorder rounded bg-offWhite focus:border-vibrantPink outline-none font-mono text-sm" 
                            placeholder="https://your-api.com/webhooks/setu" 
                        />
                        <p className="text-[10px] text-gray-500 mt-1">Must be HTTPS.</p>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-charcoal uppercase mb-2">Subscribe to Events</label>
                        <div className="space-y-3">
                            {Object.entries(AVAILABLE_WEBHOOK_EVENTS).map(([category, events]) => (
                                <div key={category} className="bg-gray-50 p-2 rounded border border-gray-100">
                                    <h5 className="font-bold text-xs text-mediumGray mb-2 uppercase">{category}</h5>
                                    <div className="grid grid-cols-2 gap-2">
                                        {events.map(event => (
                                            <label key={event} className="flex items-center space-x-2 cursor-pointer">
                                                <input 
                                                    type="checkbox" 
                                                    checked={webhookForm.events.includes(event)} 
                                                    onChange={() => toggleWebhookEvent(event)} 
                                                    className="accent-vibrantPink h-4 w-4" 
                                                />
                                                <span className="text-xs text-charcoal">{event}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {editingWebhook && (
                        <div>
                            <label className="block text-xs font-bold text-charcoal uppercase mb-1">Signing Secret</label>
                            <div className="flex items-center gap-2">
                                <input type="text" readOnly value={editingWebhook.secret} className="flex-grow p-2 border border-gray-200 rounded bg-gray-100 font-mono text-xs text-gray-600" />
                                <button type="button" onClick={() => navigator.clipboard.writeText(editingWebhook.secret)} className="text-vibrantPink text-xs font-bold hover:underline">Copy</button>
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-xs font-bold text-charcoal uppercase mb-1">Status</label>
                        <select 
                            value={webhookForm.status} 
                            onChange={e => setWebhookForm({...webhookForm, status: e.target.value as any})} 
                            className="w-full p-2 border border-softPinkBorder rounded bg-offWhite focus:border-vibrantPink outline-none"
                        >
                            <option value="Active">Active</option>
                            <option value="Disabled">Disabled</option>
                        </select>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={() => setIsWebhookModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-semibold">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-vibrantPink text-white rounded-lg text-sm font-bold hover:bg-darkMagenta shadow-lg">{editingWebhook ? "Update Endpoint" : "Create Endpoint"}</button>
                    </div>
                </form>
            </Modal>

            {/* Test Webhook Modal */}
            <Modal isOpen={isTestModalOpen} onClose={() => setIsTestModalOpen(false)} title="Test Webhook Delivery">
                <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
                    {testWebhook && (
                        <div className="bg-palePink p-3 rounded-lg border border-softPinkBorder mb-4 text-xs">
                            <p><span className="font-bold">Target URL:</span> <span className="font-mono">{testWebhook.url}</span></p>
                            <p><span className="font-bold">Method:</span> <span className="font-mono">POST</span></p>
                        </div>
                    )}

                    <div>
                        <label className="block text-xs font-bold text-charcoal uppercase mb-1">Select Event Type</label>
                        <select 
                            value={testEventType} 
                            onChange={handleTestEventChange} 
                            className="w-full p-2 border border-softPinkBorder rounded bg-offWhite focus:border-vibrantPink outline-none"
                        >
                            {Object.keys(TEST_PAYLOADS).map(evt => (
                                <option key={evt} value={evt}>{evt}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-charcoal uppercase mb-1">JSON Payload Preview</label>
                        <textarea 
                            value={testPayload} 
                            onChange={(e) => setTestPayload(e.target.value)}
                            rows={10} 
                            className="w-full p-3 border border-softPinkBorder rounded bg-charcoal text-green-400 font-mono text-xs focus:border-vibrantPink outline-none"
                        />
                        <p className="text-[10px] text-gray-500 mt-1">You can edit this JSON to test specific scenarios.</p>
                    </div>

                    {testResponse && (
                        <div className="mt-4 animate-fade-in">
                            <div className="flex items-center justify-between mb-1">
                                <label className="block text-xs font-bold text-charcoal uppercase">Response</label>
                                <span className={`text-xs font-bold px-2 py-0.5 rounded ${testResponse.code >= 200 && testResponse.code < 300 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    Status: {testResponse.code}
                                </span>
                            </div>
                            <pre className="w-full p-3 border border-gray-200 rounded bg-gray-50 text-gray-700 font-mono text-xs overflow-x-auto">
                                {testResponse.body}
                            </pre>
                        </div>
                    )}

                    <div className="pt-4 flex justify-end gap-3">
                        <button onClick={() => setIsTestModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-semibold">Close</button>
                        <button 
                            onClick={executeTest} 
                            disabled={testStatus === 'sending'}
                            className="px-6 py-2 bg-vibrantPink text-white rounded-lg text-sm font-bold hover:bg-darkMagenta shadow-lg disabled:opacity-50 flex items-center gap-2"
                        >
                            {testStatus === 'sending' ? (
                                <>
                                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Sending...
                                </>
                            ) : 'Send Test Event'}
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Key Rotation Modal */}
            <Modal isOpen={isRotateModalOpen} onClose={() => setIsRotateModalOpen(false)} title="Rotate API Key">
                <div className="space-y-4">
                    <div className="bg-veryLightAmber p-4 rounded-lg border-l-4 border-warmAmber text-charcoal">
                        <h4 className="font-bold text-sm mb-1">⚠️ Rotation Warning</h4>
                        <p className="text-xs">Rotating this key will generate a new secret immediately. The old key will remain active for <strong>24 hours</strong> (Grace Period) to allow migration.</p>
                    </div>
                    {selectedKey && (
                        <div className="bg-gray-50 p-4 rounded border border-gray-200 text-sm">
                            <div className="flex justify-between mb-1"><span className="text-gray-500">Key Name:</span> <span className="font-bold">{selectedKey.name}</span></div>
                            <div className="flex justify-between mb-1"><span className="text-gray-500">Current Prefix:</span> <span className="font-mono">{selectedKey.prefix}</span></div>
                            <div className="flex justify-between"><span className="text-gray-500">Channels:</span> <span>{selectedKey.channels.join(', ')}</span></div>
                        </div>
                    )}
                    <div className="pt-4 flex justify-end gap-3">
                        <button onClick={() => setIsRotateModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-semibold">Cancel</button>
                        <button onClick={handleRotation} className="px-6 py-2 bg-charcoal text-white rounded-lg text-sm font-bold hover:bg-black shadow-lg">Confirm Rotation</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ApiKeysManagementPage;
