
import React from 'react';
import { Widget, NavGroup, Role } from './types';

function HomeIcon() { return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>; }
export function MessageIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>; }
export function WhatsAppIcon() { return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 1.96.572 3.805 1.556 5.376L2 22l4.717-1.488A9.94 9.94 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm3.323 11.759c-.218-.11-.908-.448-1.05-.5s-.246-.075-.347.075c-.1.15-.398.5-.487.6c-.09.1-.179.113-.338.038c-.16-.075-.675-.248-1.286-.793c-.477-.428-.8-1.038-.9-1.213c-.098-.175-.015-.263.06-.338c.068-.07.15-.175.225-.262c.075-.088.1-.15.15-.25c.05-.1.025-.188-.025-.263c-.05-.075-.347-.838-.472-1.138c-.125-.3-.25-.262-.348-.262c-.098 0-.21.013-.323.013c-.112 0-.287.038-.437.213c-.15.175-.587.575-.587 1.4c0 .825.6 1.625.687 1.75c.088.125 1.188 1.912 2.9 2.587c.412.163.737.263.987.338c.25.075.475.062.65-.038c.187-.1.908-.737 1.033-.9c.125-.162.125-.3.088-.412z" clipRule="evenodd" /></svg>; }
export function RcsIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>; }
export function VoiceIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>; }
export function EmailIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25-2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>; }
export function BotIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 7.5l.415-.207a.75.75 0 011.085.67V10.5m0 0h6m-6 0a.75.75 0 00.75.75h4.5a.75.75 0 00.75-.75V7.5a.75.75 0 00-.75-.75h-4.5A.75.75 0 008.25 7.5v3zM3.375 21a1.5 1.5 0 001.5-1.5v-1.5a1.5 1.5 0 00-3 0V19.5a1.5 1.5 0 001.5 1.5zM20.625 21a1.5 1.5 0 001.5-1.5v-1.5a1.5 1.5 0 00-3 0V19.5a1.5 1.5 0 001.5 1.5zM12 21a1.5 1.5 0 001.5-1.5v-1.5a1.5 1.5 0 00-3 0V19.5A1.5 1.5 0 0012 21zM12 3a9 9 0 100 18 9 9 0 000-18z" /></svg>; }
function IvrIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H5.25A2.25 2.25 0 003 3.75v16.5a2.25 2.25 0 002.25 2.25h13.5A2.25 2.25 0 0021 20.25V10.5M10.5 1.5L15 6h5.25" /><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 10.5c0 .678.234 1.32.65 1.85.415.53.988.948 1.65.948h.001c.662 0 1.235-.418 1.65-.948.416-.53.65-1.172.65-1.85s-.234-1.32-.65-1.85a2.25 2.25 0 00-1.65-.948h-.001a2.25 2.25 0 00-1.65.948c-.416.53-.65 1.172-.65 1.85zM8.25 15h7.5" /></svg>; }
function CallCentreIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5a6 6 0 10-12 0v1.5a6 6 0 006 6zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>; }
function ContactsIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 10.5v5.25m-4.5-5.25v5.25m-4.5-5.25v5.25m13.5-5.25v5.25M5.25 6.75h13.5A2.25 2.25 0 0121 9v10.5a2.25 2.25 0 01-2.25-2.25H5.25A2.25 2.25 0 013 19.5V9a2.25 2.25 0 012.25-2.25z" /></svg>; }
function DltIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V5.25A2.25 2.25 0 0017.25 3H6.75A2.25 2.25 0 004.5 5.25V21" /></svg>; }
function AccountManagementIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.962a3.75 3.75 0 100-5.925 3.75 3.75 0 000 5.925zM12 21a9.094 9.094 0 01-3.741-.479 3 3 0 01-4.682-2.72M12 3a3.75 3.75 0 00-3.75 3.75v.625A3.75 3.75 0 0012 11.25a3.75 3.75 0 003.75-3.75V6.75A3.75 3.75 0 0012 3z" /></svg>; }
function AnalyticsIcon() { return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>; }
function ComplianceSettingsIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" /></svg>; }
function ApiIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" /></svg>; }
function SupportIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 22l-.648-1.437a3.375 3.375 0 00-2.672-2.672L11.25 18l1.438-.648a3.375 3.375 0 002.672-2.672L16.25 14l.648 1.438a3.375 3.375 0 002.672 2.672L21.75 18l-1.438.648a3.375 3.375 0 00-2.672 2.672z" /></svg>; }
function KnowledgeBaseIcon() { return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>; }

export const NAV_STRUCTURE: NavGroup[] = [
    {
        name: null,
        links: [{ name: 'Dashboard', icon: <HomeIcon /> }]
    },
    {
        name: 'COMMUNICATION CHANNELS',
        links: [
            { name: 'Bulk SMS', icon: <MessageIcon />, subLinks: [
                { name: 'Create Campaign' }, 
                { name: 'Campaign List' }, 
                { name: 'Analytics & Reports' }, 
                { name: 'DND/NDNC Compliance' }
            ]},
            { name: 'Business WhatsApp', icon: <WhatsAppIcon />, subLinks: [
                { name: 'Create Campaign' }, 
                { name: 'Campaign List' }, 
                { name: 'WhatsApp Agent Management' },
                { name: 'Templates & Approvals', subLinks: [
                    { name: 'Marketing Templates' }, 
                    { name: 'Utility Templates' }, 
                    { name: 'WhatsApp Compliance Guide' }
                ]},
                { name: 'BSP Onboarding' },
                { name: 'Analytics & Reports' }
            ]},
            { name: 'Google RCS Messaging', icon: <RcsIcon />, subLinks: [
                { name: 'Create Campaign' }, 
                { name: 'Campaign List' },
                { name: 'Templates & Approvals', subLinks: [
                    { name: 'Rich Media Templates' },
                    { name: 'Carousel Templates' },
                    { name: 'Action Cards Templates' },
                    { name: 'RBM Approval Workflow' },
                    { name: 'Google RBM Compliance Guide' },
                    { name: 'Best Practices' },
                ]},
                { name: 'Operator Integration' },
                { name: 'Analytics & Reports' }
            ]},
            { name: 'Voice Call / OBD', icon: <VoiceIcon />, subLinks: [
                { name: 'Create Campaign' }, 
                { name: 'Campaign List' }, 
                { name: 'Call Scripts' }, 
                { name: 'Analytics & Reports' }
            ]},
            { name: 'IVR Solution', icon: <IvrIcon />, subLinks: [
                { name: 'Create Campaign' }, 
                { name: 'Campaign List' }, 
                { name: 'IVR Flow Builder' }, 
                { name: 'Analytics & Reports' }
            ]},
            { name: 'Email Services', icon: <EmailIcon />, subLinks: [
                { name: 'Create Campaign' }, 
                { name: 'Campaign List' }, 
                { name: 'Email Templates' }, 
                { name: 'Email Authentication (DKIM/SPF)' }, 
                { name: 'Analytics & Reports' }
            ]},
            { name: 'AI Voice Bot', icon: <BotIcon />, subLinks: [
                { name: 'Create Campaign' }, 
                { name: 'Campaign List' }, 
                { name: 'Conversation Designer' }, 
                { name: 'Analytics & Reports' }
            ]},
            { name: 'Call Centre Solution', icon: <CallCentreIcon />, subLinks: [
                { name: 'Create Campaign' }, 
                { name: 'Agent Management' }, 
                { name: 'Call Queues & Routing' }, 
                { name: 'Recording Management' }, 
                { name: 'Analytics & Reports' }
            ]}
        ]
    },
    {
        name: 'CONTENT & COMPLIANCE MANAGEMENT',
        links: [
            { name: 'Address Book', icon: <ContactsIcon /> },
            { name: 'Contacts & Lists', icon: <ContactsIcon />, subLinks: [
                { name: 'Upload/Import Contacts' }, 
                { name: 'DND Scrubbing' }, 
                { name: 'Segmentation' }, 
                { name: 'Opt-in/Opt-out Management' }
            ]},
            { name: 'Header & DLT Management', icon: <DltIcon />, subLinks: [
                { name: 'Add Header (Sender ID)' }, 
                { name: 'Primary DLT Entity Registration' },
                { name: 'Telecom Provider Integration', subLinks: [
                    { name: 'Jio DLT' }, 
                    { name: 'Airtel DLT' }, 
                    { name: 'VI DLT' }, 
                    { name: 'BSNL DLT' }, 
                    { name: 'Tata Teleservices' }, 
                    { name: 'STPL (SmartPing)' }
                ]},
                { name: 'Manual Entry (Approved Details)' }, 
                { name: 'Compliance Status' }, 
                { name: 'Audit Trail' }
            ]}
        ]
    },
    {
        name: 'ACCOUNT & BILLING',
        links: [
            { name: 'Account & Billing', icon: <AccountManagementIcon />, subLinks: [
                { name: 'Overview' },
                { name: 'Create Account' },
                { name: 'Manage Accounts' },
                { name: 'Pricing & Rates' },
                { name: 'Billing & Invoices' },
                { name: 'Account Audit Trail' },
            ]}
        ]
    },
    {
        name: 'REPORTING & ANALYTICS',
        links: [
            { name: 'Reports & Analytics', icon: <AnalyticsIcon />, subLinks: [
                { name: 'Channel-wise Analytics' }, 
                { name: 'Campaign Performance' }, 
                { name: 'Agent Performance' }, 
                { name: 'Compliance Reports' }, 
                { name: 'Billing Reports' }
            ]}
        ]
    },
    {
        name: 'ADMINISTRATION',
        links: [
            { name: 'Compliance & Settings', icon: <ComplianceSettingsIcon />, subLinks: [
                { name: 'DLT/NDNC Status' }, 
                { name: 'Consent Management' }, 
                { name: 'Security Settings (2FA, MFA)' }, 
                { name: 'User & Role Management' }, 
                { name: 'Audit Logs' }, 
                { name: 'Data Retention Policy' }
            ]},
            { name: 'API & Integrations', icon: <ApiIcon />, subLinks: [
                { name: 'API Keys Management' }, 
                { name: 'Webhook Configuration' }, 
                { name: 'CRM Connectors' }, 
                { name: 'Third-Party Integrations' }, 
                { name: 'SDK Documentation' }
            ]},
            { name: 'Knowledge Base', icon: <KnowledgeBaseIcon />, subLinks: [
                { name: 'Product Manual' },
                { name: 'Getting Started Guide' },
                { name: 'Best Practices', subLinks: [
                    { name: 'WhatsApp Best Practices' },
                    { name: 'SMS Best Practices' },
                    { name: 'RCS Best Practices' },
                    { name: 'Voice/IVR Best Practices' },
                    { name: 'Email Best Practices' },
                    { name: 'BSP Onboarding Guide' },
                    { name: 'Template Creation Best Practices' },
                ]},
                { name: 'Compliance Guidelines' },
                { name: 'User Guides & Tutorials' },
                { name: 'FAQs' },
                { name: 'Troubleshooting' },
                { name: 'Templates Library' },
                { name: 'External Resources' },
            ]},
            { name: 'Support & Help', icon: <SupportIcon />, subLinks: [
                { name: 'Onboarding Guides' }, 
                { name: 'Knowledge Base' }, 
                { name: 'FAQ' }, 
                { name: 'Support Tickets' }, 
                { name: 'Feedback' }
            ]}
        ]
    }
];

export const ALL_WIDGETS: Widget[] = [
  { id: 'sms-delivered', title: 'SMS Delivered', value: '1.2M', change: '+5.4%', changeType: 'increase' },
  { id: 'whatsapp-conversations', title: 'WhatsApp Conversations', value: '89.4k', change: '+12.1%', changeType: 'increase' },
  { id: 'emails-opened', title: 'Emails Opened', value: '72.3%', change: '-1.8%', changeType: 'decrease' },
  { id: 'voice-calls-made', title: 'Voice Calls Made', value: '21.7k', change: '+2.3%', changeType: 'increase' },
  { id: 'campaign-status', title: 'Campaign Status', value: '5 Active', change: '+2 today', changeType: 'increase' },
  { id: 'response-rates', title: 'Avg. Response Rate', value: '22.5%', change: '-0.5%', changeType: 'decrease' },
  { id: 'agent-availability', title: 'Agents Online', value: '18 / 25', change: '72%', changeType: 'increase' },
];
