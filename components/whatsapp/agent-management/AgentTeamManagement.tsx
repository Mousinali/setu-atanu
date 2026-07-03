
import React, { useState } from 'react';
import { WhatsAppAgent, WhatsAppAgentRole, WhatsAppAgentStatus } from '../../../types';
import Modal from '../../Modal';

const mockAgents: WhatsAppAgent[] = [
    { id: 'ag1', name: 'Priya Singh', email: 'priya@setu.io', mobileNumber: '+91 98765 43210', role: 'Admin', status: WhatsAppAgentStatus.Online, activeConversations: 5, avgResponseTime: '1m 32s', lastOnline: 'Online now', avatarUrl: 'https://i.pravatar.cc/150?u=1' },
    { id: 'ag2', name: 'Ravi Kumar', email: 'ravi@setu.io', mobileNumber: '+91 99887 76655', role: 'Manager', status: WhatsAppAgentStatus.Online, activeConversations: 3, avgResponseTime: '2m 05s', lastOnline: 'Online now', avatarUrl: 'https://i.pravatar.cc/150?u=2' },
    { id: 'ag3', name: 'Sunita Sharma', email: 'sunita@setu.io', mobileNumber: '+91 88776 65544', role: 'Agent', status: WhatsAppAgentStatus.Busy, activeConversations: 8, avgResponseTime: '3m 45s', lastOnline: 'Online now', avatarUrl: 'https://i.pravatar.cc/150?u=3' },
    { id: 'ag4', name: 'Amit Patel', email: 'amit@setu.io', mobileNumber: '+91 77665 54433', role: 'Agent', status: WhatsAppAgentStatus.Offline, activeConversations: 0, avgResponseTime: '2m 10s', lastOnline: '15m ago', avatarUrl: 'https://i.pravatar.cc/150?u=4' },
];

const AgentTeamManagement: React.FC = () => {
    const [agents, setAgents] = useState<WhatsAppAgent[]>(mockAgents);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAgentId, setEditingAgentId] = useState<string | null>(null);

    // Form State
    const [agentName, setAgentName] = useState('');
    const [agentEmail, setAgentEmail] = useState('');
    const [agentMobile, setAgentMobile] = useState('');
    const [agentRole, setAgentRole] = useState<WhatsAppAgentRole>('Agent');

    const handleOpenAddModal = () => {
        setEditingAgentId(null);
        setAgentName('');
        setAgentEmail('');
        setAgentMobile('');
        setAgentRole('Agent');
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (agent: WhatsAppAgent) => {
        setEditingAgentId(agent.id);
        setAgentName(agent.name);
        setAgentEmail(agent.email || '');
        setAgentMobile(agent.mobileNumber || '');
        setAgentRole(agent.role || 'Agent');
        setIsModalOpen(true);
    };

    const handleSaveAgent = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (editingAgentId) {
            // Edit Mode
            setAgents(prev => prev.map(agent => 
                agent.id === editingAgentId 
                ? { ...agent, name: agentName, email: agentEmail, mobileNumber: agentMobile, role: agentRole } 
                : agent
            ));
        } else {
            // Add Mode
            const newAgent: WhatsAppAgent = {
                id: `ag${Date.now()}`,
                name: agentName,
                email: agentEmail,
                mobileNumber: agentMobile,
                role: agentRole,
                status: WhatsAppAgentStatus.Offline,
                activeConversations: 0,
                avgResponseTime: '-',
                lastOnline: 'Never',
                avatarUrl: `https://i.pravatar.cc/150?u=${Date.now()}`
            };
            setAgents(prev => [...prev, newAgent]);
        }
        
        setIsModalOpen(false);
    };

    const handleDeleteAgent = (agentId: string) => {
        if (window.confirm('Are you sure you want to remove this agent? This action cannot be undone.')) {
             setAgents(prev => prev.filter(a => a.id !== agentId));
        }
    }

    const StatusBadge: React.FC<{ status: WhatsAppAgentStatus }> = ({ status }) => {
        const colors = {
            [WhatsAppAgentStatus.Online]: 'bg-freshGreen',
            [WhatsAppAgentStatus.Busy]: 'bg-warmAmber',
            [WhatsAppAgentStatus.Offline]: 'bg-lightGray',
        };
        return (
            <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${colors[status]}`}></span>
                <span className="text-sm text-charcoal">{status}</span>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-lg font-bold text-charcoal">Team Members ({agents.length})</h3>
                    <p className="text-sm text-mediumGray">Manage roles, permissions, and view real-time status.</p>
                </div>
                <button 
                    onClick={handleOpenAddModal}
                    className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-4 rounded-lg shadow-subtle transition-colors flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                    Add Agent
                </button>
            </div>

            <div className="bg-white rounded-xl border border-softPinkBorder overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-palePink text-charcoal text-sm uppercase">
                        <tr>
                            <th className="p-4 font-semibold">Agent</th>
                            <th className="p-4 font-semibold">Role</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold">Active Chats</th>
                            <th className="p-4 font-semibold">Avg Response</th>
                            <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-charcoal">
                        {agents.map(agent => (
                            <tr key={agent.id} className="border-b border-veryLightPink last:border-0 hover:bg-softCream transition-colors">
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <img src={agent.avatarUrl} alt={agent.name} className="w-10 h-10 rounded-full border border-softPinkBorder" />
                                        <div>
                                            <div className="font-semibold">{agent.name}</div>
                                            <div className="text-xs text-mediumGray">{agent.email}</div>
                                            {agent.mobileNumber && <div className="text-xs text-mediumGray">{agent.mobileNumber}</div>}
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                        agent.role === 'Admin' ? 'bg-orchidPurple/10 text-orchidPurple' : 
                                        agent.role === 'Manager' ? 'bg-brightBlue/10 text-brightBlue' : 
                                        'bg-gray-100 text-gray-600'
                                    }`}>
                                        {agent.role}
                                    </span>
                                </td>
                                <td className="p-4"><StatusBadge status={agent.status} /></td>
                                <td className="p-4 font-mono">{agent.activeConversations}</td>
                                <td className="p-4 font-mono">{agent.avgResponseTime}</td>
                                <td className="p-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button 
                                            onClick={() => handleOpenEditModal(agent)}
                                            className="p-2 text-mediumGray hover:text-vibrantPink hover:bg-palePink rounded-lg transition-colors"
                                            title="Edit Agent"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" />
                                            </svg>
                                        </button>
                                        <button 
                                            onClick={() => handleDeleteAgent(agent.id)}
                                            className="p-2 text-mediumGray hover:text-softRed hover:bg-veryLightRed rounded-lg transition-colors"
                                            title="Remove Agent"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingAgentId ? "Edit Team Member" : "Add New Team Member"}>
                <form onSubmit={handleSaveAgent} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-charcoal mb-1">Full Name</label>
                        <input required type="text" value={agentName} onChange={e => setAgentName(e.target.value)} className="w-full border border-softPinkBorder rounded-lg p-2 bg-offWhite focus:border-vibrantPink outline-none" placeholder="e.g. John Doe" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-charcoal mb-1">Email Address</label>
                            <input required type="email" value={agentEmail} onChange={e => setAgentEmail(e.target.value)} className="w-full border border-softPinkBorder rounded-lg p-2 bg-offWhite focus:border-vibrantPink outline-none" placeholder="agent@company.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-charcoal mb-1">Mobile Number</label>
                            <input 
                                type="tel" 
                                value={agentMobile} 
                                onChange={e => setAgentMobile(e.target.value)} 
                                className="w-full border border-softPinkBorder rounded-lg p-2 bg-offWhite focus:border-vibrantPink outline-none" 
                                placeholder="+91 98765 43210" 
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-charcoal mb-1">Role</label>
                        <select value={agentRole} onChange={e => setAgentRole(e.target.value as WhatsAppAgentRole)} className="w-full border border-softPinkBorder rounded-lg p-2 bg-offWhite focus:border-vibrantPink outline-none">
                            <option value="Agent">Agent (Standard Access)</option>
                            <option value="Manager">Manager (Supervisor)</option>
                            <option value="Admin">Admin (Full Control)</option>
                        </select>
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-vibrantPink text-white font-bold rounded-lg hover:bg-darkMagenta">
                            {editingAgentId ? "Save Changes" : "Add Member"}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default AgentTeamManagement;
