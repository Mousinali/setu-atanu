
import React, { useState } from 'react';
import AgentInbox from './whatsapp/agent-management/AgentInbox';
import AgentTeamManagement from './whatsapp/agent-management/AgentTeamManagement';
import RoutingConfig from './whatsapp/agent-management/RoutingConfig';

const WhatsAppAgentPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'inbox' | 'team' | 'routing'>('inbox');

    return (
        <div className="space-y-6 animate-fade-in h-[calc(100vh-140px)] flex flex-col">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 flex-shrink-0">
                 <div>
                    <h2 className="text-2xl font-semibold text-charcoal">WhatsApp Multi-Agent System</h2>
                    <p className="text-mediumGray mt-1">Shared inbox and team management for customer support.</p>
                </div>
                <nav className="flex space-x-2 bg-softCream p-1 rounded-lg border border-softPinkBorder">
                    <button
                        onClick={() => setActiveTab('inbox')}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-all ${
                            activeTab === 'inbox' 
                            ? 'bg-vibrantPink text-offWhite shadow-sm' 
                            : 'text-mediumGray hover:text-charcoal hover:bg-offWhite'
                        }`}
                    >
                        Team Inbox
                    </button>
                    <button
                        onClick={() => setActiveTab('team')}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-all ${
                            activeTab === 'team' 
                            ? 'bg-vibrantPink text-offWhite shadow-sm' 
                            : 'text-mediumGray hover:text-charcoal hover:bg-offWhite'
                        }`}
                    >
                        Agent Management
                    </button>
                    <button
                        onClick={() => setActiveTab('routing')}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-all ${
                            activeTab === 'routing' 
                            ? 'bg-vibrantPink text-offWhite shadow-sm' 
                            : 'text-mediumGray hover:text-charcoal hover:bg-offWhite'
                        }`}
                    >
                        Routing & Settings
                    </button>
                </nav>
            </div>

            <div className="flex-grow overflow-hidden rounded-xl border border-softPinkBorder bg-offWhite shadow-subtle relative">
                {activeTab === 'inbox' && <AgentInbox />}
                {activeTab === 'team' && <div className="p-6 h-full overflow-auto"><AgentTeamManagement /></div>}
                {activeTab === 'routing' && <div className="p-6 h-full overflow-auto"><RoutingConfig /></div>}
            </div>
        </div>
    );
};

export default WhatsAppAgentPage;
