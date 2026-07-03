
import React, { useState, useEffect, useRef } from 'react';
import { WhatsAppConversation, ChatMessage, WhatsAppAgent } from '../../../types';

// Mock Data
const mockAgents: WhatsAppAgent[] = [
    { id: 'ag1', name: 'Priya Singh', status: 'Online' } as any,
    { id: 'ag2', name: 'Rahul Sharma', status: 'Busy' } as any,
    { id: 'ag3', name: 'Amit Patel', status: 'Offline' } as any,
];

const mockConversations: WhatsAppConversation[] = [
    { id: 'c1', customerName: 'Aditi Roy', customerNumber: '+91 98765 43210', lastMessage: 'I need help with my recent order.', lastMessageTime: '10:30 AM', unreadCount: 2, status: 'Open', assignedAgentId: null, channel: 'WhatsApp', tags: ['support', 'high-priority'] },
    { id: 'c2', customerName: 'Vikram Malhotra', customerNumber: '+91 99887 76655', lastMessage: 'Thanks for the update!', lastMessageTime: 'Yesterday', unreadCount: 0, status: 'Resolved', assignedAgentId: 'ag1', channel: 'WhatsApp', tags: ['sales'] },
    { id: 'c3', customerName: 'Sanya Gupta', customerNumber: '+91 88776 65544', lastMessage: 'Is this item in stock?', lastMessageTime: '10:45 AM', unreadCount: 1, status: 'Open', assignedAgentId: 'ag2', channel: 'WhatsApp', tags: ['inquiry'] },
];

const mockMessages: Record<string, ChatMessage[]> = {
    'c1': [
        { id: 'm1', conversationId: 'c1', senderId: 'customer', senderName: 'Aditi Roy', type: 'text', content: 'Hi, I ordered a dress yesterday but haven\'t received shipping info.', timestamp: '10:28 AM' },
        { id: 'm2', conversationId: 'c1', senderId: 'customer', senderName: 'Aditi Roy', type: 'text', content: 'I need help with my recent order.', timestamp: '10:30 AM' },
    ],
    'c3': [
        { id: 'm3', conversationId: 'c3', senderId: 'customer', senderName: 'Sanya Gupta', type: 'text', content: 'Is the red saree in stock?', timestamp: '10:45 AM' },
    ]
};

const AgentInbox: React.FC = () => {
    const [filter, setFilter] = useState<'all' | 'mine' | 'unassigned' | 'resolved'>('unassigned');
    const [selectedConvId, setSelectedConvId] = useState<string | null>(null);
    const [conversations, setConversations] = useState<WhatsAppConversation[]>(mockConversations);
    const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(mockMessages);
    const [inputText, setInputText] = useState('');
    const [isInternalNote, setIsInternalNote] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const currentUserAgentId = 'ag1'; // Simulating logged-in agent

    // Filter logic
    const filteredConversations = conversations.filter(c => {
        if (filter === 'resolved') return c.status === 'Resolved';
        if (c.status === 'Resolved') return false; // Hide resolved from other views
        if (filter === 'unassigned') return c.assignedAgentId === null;
        if (filter === 'mine') return c.assignedAgentId === currentUserAgentId;
        return true; // 'all'
    });

    const activeConv = conversations.find(c => c.id === selectedConvId);
    const currentMessages = selectedConvId ? (messages[selectedConvId] || []) : [];

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [currentMessages, selectedConvId]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim() || !selectedConvId) return;

        const newMessage: ChatMessage = {
            id: `new_${Date.now()}`,
            conversationId: selectedConvId,
            senderId: currentUserAgentId,
            senderName: 'You',
            type: isInternalNote ? 'note' : 'text',
            content: inputText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isInternal: isInternalNote
        };

        setMessages(prev => ({
            ...prev,
            [selectedConvId]: [...(prev[selectedConvId] || []), newMessage]
        }));
        
        // Update last message preview
        setConversations(prev => prev.map(c => 
            c.id === selectedConvId 
                ? { ...c, lastMessage: isInternalNote ? 'Internal Note' : inputText, lastMessageTime: 'Just now', status: 'Open' }
                : c
        ));

        setInputText('');
        setIsInternalNote(false);
    };

    const handleAssign = (agentId: string) => {
        if (!selectedConvId) return;
        setConversations(prev => prev.map(c => 
            c.id === selectedConvId ? { ...c, assignedAgentId: agentId } : c
        ));
    };

    const handleResolve = () => {
        if (!selectedConvId) return;
        setConversations(prev => prev.map(c => 
            c.id === selectedConvId ? { ...c, status: 'Resolved' } : c
        ));
        setSelectedConvId(null); // Close chat
    };

    return (
        <div className="flex h-full">
            {/* Left Sidebar: Filters & List */}
            <div className="w-1/3 min-w-[300px] border-r border-softPinkBorder flex flex-col bg-white">
                <div className="p-4 border-b border-softPinkBorder bg-softCream">
                    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                        {['unassigned', 'mine', 'all', 'resolved'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f as any)}
                                className={`px-3 py-1 rounded-full text-xs font-bold capitalize whitespace-nowrap transition-colors ${
                                    filter === f ? 'bg-charcoal text-white' : 'bg-offWhite text-mediumGray hover:bg-palePink'
                                }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    <input 
                        type="text" 
                        placeholder="Search conversations..." 
                        className="w-full mt-2 bg-white border border-softPinkBorder rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-vibrantPink"
                    />
                </div>
                <div className="flex-grow overflow-y-auto">
                    {filteredConversations.length === 0 ? (
                        <div className="text-center p-8 text-mediumGray text-sm">No conversations found.</div>
                    ) : (
                        filteredConversations.map(conv => (
                            <div 
                                key={conv.id}
                                onClick={() => setSelectedConvId(conv.id)}
                                className={`p-4 border-b border-veryLightPink cursor-pointer hover:bg-softCream transition-colors ${selectedConvId === conv.id ? 'bg-palePink border-l-4 border-l-vibrantPink' : ''}`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className={`font-semibold text-sm ${conv.unreadCount > 0 ? 'text-charcoal' : 'text-mediumGray'}`}>{conv.customerName}</h4>
                                    <span className="text-[10px] text-lightGray">{conv.lastMessageTime}</span>
                                </div>
                                <p className="text-xs text-mediumGray line-clamp-1 mb-2">{conv.lastMessage}</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-1">
                                        {conv.tags.map(tag => (
                                            <span key={tag} className="px-1.5 py-0.5 bg-veryLightBlue text-softBlue rounded text-[10px] uppercase">{tag}</span>
                                        ))}
                                    </div>
                                    {conv.assignedAgentId ? (
                                        <span className="text-[10px] bg-veryLightGreen text-freshGreen px-1.5 py-0.5 rounded">
                                            {mockAgents.find(a => a.id === conv.assignedAgentId)?.name.split(' ')[0] || 'Agent'}
                                        </span>
                                    ) : (
                                        <span className="text-[10px] bg-veryLightRed text-softRed px-1.5 py-0.5 rounded">Unassigned</span>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Right Side: Chat Interface */}
            <div className="flex-grow flex flex-col bg-offWhite">
                {selectedConvId && activeConv ? (
                    <>
                        {/* Chat Header */}
                        <div className="h-16 border-b border-softPinkBorder flex items-center justify-between px-6 bg-white flex-shrink-0">
                            <div>
                                <h3 className="font-bold text-charcoal">{activeConv.customerName}</h3>
                                <p className="text-xs text-mediumGray">{activeConv.customerNumber}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <select 
                                    value={activeConv.assignedAgentId || ''} 
                                    onChange={(e) => handleAssign(e.target.value)}
                                    className="text-sm border border-softPinkBorder rounded-md px-2 py-1 bg-white focus:outline-none focus:border-vibrantPink"
                                >
                                    <option value="">Unassigned</option>
                                    {mockAgents.map(agent => (
                                        <option key={agent.id} value={agent.id}>{agent.name}</option>
                                    ))}
                                </select>
                                <button onClick={handleResolve} className="p-2 text-freshGreen hover:bg-veryLightGreen rounded-full" title="Resolve Conversation">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                </button>
                            </div>
                        </div>

                        {/* Chat Messages */}
                        <div className="flex-grow p-6 overflow-y-auto space-y-4 bg-softCream/30">
                            {currentMessages.map(msg => (
                                <div key={msg.id} className={`flex flex-col ${msg.senderId === 'customer' ? 'items-start' : 'items-end'}`}>
                                    <div className={`max-w-[70%] rounded-lg p-3 text-sm shadow-sm ${
                                        msg.type === 'note' 
                                            ? 'bg-veryLightAmber border border-warmAmber/30 text-charcoal italic' 
                                            : msg.senderId === 'customer' 
                                                ? 'bg-white text-charcoal border border-veryLightPink' 
                                                : 'bg-palePink text-charcoal border border-lightRose'
                                    }`}>
                                        {msg.type === 'note' && <span className="block text-[10px] font-bold text-warmAmber mb-1">🔒 Internal Note</span>}
                                        {msg.content}
                                    </div>
                                    <span className="text-[10px] text-lightGray mt-1 px-1">{msg.timestamp} • {msg.senderName}</span>
                                </div>
                            ))}
                            <div ref={chatEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-white border-t border-softPinkBorder">
                            <div className="flex items-center justify-between mb-2 px-1">
                                <label className="flex items-center cursor-pointer text-xs font-semibold text-mediumGray hover:text-charcoal select-none">
                                    <div className={`w-8 h-4 rounded-full p-0.5 mr-2 transition-colors ${isInternalNote ? 'bg-warmAmber' : 'bg-lightGray'}`}>
                                        <div className={`w-3 h-3 bg-white rounded-full shadow-sm transform transition-transform ${isInternalNote ? 'translate-x-4' : ''}`}></div>
                                    </div>
                                    Internal Note (Private)
                                </label>
                            </div>
                            <form onSubmit={handleSendMessage} className="flex gap-2">
                                <input 
                                    type="text" 
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    placeholder={isInternalNote ? "Add a private note for the team..." : "Type a message..."}
                                    className={`flex-grow rounded-lg px-4 py-3 focus:outline-none border focus:ring-1 ${isInternalNote ? 'bg-veryLightAmber border-warmAmber focus:border-warmAmber focus:ring-warmAmber' : 'bg-offWhite border-softPinkBorder focus:border-vibrantPink focus:ring-vibrantPink'}`}
                                />
                                <button 
                                    type="submit"
                                    className={`px-4 py-2 rounded-lg font-bold text-white transition-colors ${isInternalNote ? 'bg-warmAmber hover:bg-orange-500' : 'bg-vibrantPink hover:bg-darkMagenta'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-mediumGray">
                        <div className="w-16 h-16 bg-palePink rounded-full flex items-center justify-center mb-4 text-vibrantPink">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                        </div>
                        <p>Select a conversation to start chatting.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AgentInbox;
