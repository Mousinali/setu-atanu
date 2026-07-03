
import React, { useState } from 'react';

const RoutingConfig: React.FC = () => {
    const [assignmentLogic, setAssignmentLogic] = useState<'round-robin' | 'manual' | 'load-balanced'>('round-robin');
    const [autoAssign, setAutoAssign] = useState(true);
    const [businessHours, setBusinessHours] = useState({ start: '09:00', end: '18:00' });

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            {/* Assignment Logic Section */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                <h3 className="text-lg font-bold text-charcoal mb-4">🤖 Conversation Routing Logic</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-softPinkBorder rounded-lg bg-softCream">
                        <div>
                            <p className="font-semibold text-charcoal">Auto-Assign New Conversations</p>
                            <p className="text-sm text-mediumGray">Automatically distribute incoming messages to available agents.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={autoAssign} onChange={e => setAutoAssign(e.target.checked)} className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-freshGreen"></div>
                        </label>
                    </div>

                    {autoAssign && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                            <div 
                                onClick={() => setAssignmentLogic('round-robin')}
                                className={`cursor-pointer p-4 border rounded-lg transition-all ${assignmentLogic === 'round-robin' ? 'border-vibrantPink bg-palePink' : 'border-softPinkBorder hover:bg-offWhite'}`}
                            >
                                <div className="font-bold text-charcoal mb-1">Round Robin</div>
                                <p className="text-xs text-mediumGray">Distribute equally in a circular order.</p>
                            </div>
                            <div 
                                onClick={() => setAssignmentLogic('load-balanced')}
                                className={`cursor-pointer p-4 border rounded-lg transition-all ${assignmentLogic === 'load-balanced' ? 'border-vibrantPink bg-palePink' : 'border-softPinkBorder hover:bg-offWhite'}`}
                            >
                                <div className="font-bold text-charcoal mb-1">Load Balanced</div>
                                <p className="text-xs text-mediumGray">Assign to agent with fewest active chats.</p>
                            </div>
                            <div 
                                onClick={() => setAssignmentLogic('manual')}
                                className={`cursor-pointer p-4 border rounded-lg transition-all ${assignmentLogic === 'manual' ? 'border-vibrantPink bg-palePink' : 'border-softPinkBorder hover:bg-offWhite'}`}
                            >
                                <div className="font-bold text-charcoal mb-1">Manual / Supervisor</div>
                                <p className="text-xs text-mediumGray">Conversations land in 'Unassigned' queue.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Business Hours Section */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                <h3 className="text-lg font-bold text-charcoal mb-4">🕒 Business Hours & Availability</h3>
                <p className="text-sm text-mediumGray mb-4">Outside these hours, customers will receive an "Away" message and conversations will be queued.</p>
                
                <div className="flex gap-6 items-center">
                    <div>
                        <label className="block text-xs font-bold text-charcoal uppercase mb-1">Start Time</label>
                        <input type="time" value={businessHours.start} onChange={e => setBusinessHours({...businessHours, start: e.target.value})} className="border border-softPinkBorder rounded p-2 bg-offWhite" />
                    </div>
                    <span className="text-mediumGray">—</span>
                    <div>
                        <label className="block text-xs font-bold text-charcoal uppercase mb-1">End Time</label>
                        <input type="time" value={businessHours.end} onChange={e => setBusinessHours({...businessHours, end: e.target.value})} className="border border-softPinkBorder rounded p-2 bg-offWhite" />
                    </div>
                </div>

                <div className="mt-6">
                    <label className="block text-sm font-bold text-charcoal mb-2">Away Message</label>
                    <textarea 
                        rows={3} 
                        className="w-full border border-softPinkBorder rounded-lg p-3 text-sm bg-offWhite focus:outline-none focus:border-vibrantPink"
                        defaultValue="Thanks for contacting us! Our team is currently offline. We will get back to you during our business hours (9 AM - 6 PM IST)."
                    ></textarea>
                </div>
            </div>
            
            <div className="flex justify-end">
                <button className="bg-vibrantPink hover:bg-darkMagenta text-white font-bold py-2 px-6 rounded-lg shadow-subtle">Save Configuration</button>
            </div>
        </div>
    );
};

export default RoutingConfig;
