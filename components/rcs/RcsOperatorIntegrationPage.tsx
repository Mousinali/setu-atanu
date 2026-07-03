
import React, { useState } from 'react';

const RcsOperatorIntegrationPage: React.FC = () => {
    // State to toggle operators (simulation)
    const [operators, setOperators] = useState({
        jio: true,
        airtel: true,
        vi: true,
        bsnl: true
    });

    const toggleOperator = (op: keyof typeof operators) => {
        setOperators(prev => ({ ...prev, [op]: !prev[op] }));
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-semibold text-charcoal">RCS Operator Integration & Multi-Route Capability</h2>
                    <p className="text-mediumGray mt-1">Manage carrier connections, routing logic, and failover strategies for Indian networks.</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-freshGreen opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-freshGreen"></span>
                    </span>
                    <span className="text-sm font-semibold text-freshGreen">System Operational</span>
                </div>
            </div>

            {/* Operator Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Jio */}
                <div className={`bg-white p-5 rounded-xl border transition-all ${operators.jio ? 'border-softPinkBorder shadow-subtle' : 'border-gray-200 bg-gray-50 opacity-75'}`}>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="font-bold text-lg text-blue-700">Jio</h3>
                            <span className={`px-2 py-0.5 rounded text-xs font-bold border ${operators.jio ? 'bg-green-100 text-green-800 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
                                {operators.jio ? 'LIVE' : 'DISABLED'}
                            </span>
                        </div>
                        <div className="flex flex-col items-center">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={operators.jio} onChange={() => toggleOperator('jio')} className="sr-only peer" />
                                <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-freshGreen"></div>
                            </label>
                        </div>
                    </div>
                    <ul className="text-xs space-y-2 text-mediumGray">
                        <li className="flex justify-between"><span>Coverage:</span> <span className="font-semibold text-charcoal">35M+ Devices</span></li>
                        <li className="flex justify-between"><span>Latency:</span> <span className="font-semibold text-charcoal">120ms</span></li>
                        <li className="flex justify-between"><span>RBM Agent:</span> <span className="font-semibold text-freshGreen">Verified</span></li>
                    </ul>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex gap-2">
                        <button disabled={!operators.jio} className="flex-1 py-1.5 text-xs font-semibold bg-blue-50 text-blue-700 rounded hover:bg-blue-100 disabled:bg-gray-100 disabled:text-gray-400">Test Route</button>
                        <button disabled={!operators.jio} className="flex-1 py-1.5 text-xs font-semibold bg-gray-50 text-mediumGray rounded hover:bg-gray-100 disabled:bg-gray-100 disabled:text-gray-400">Logs</button>
                    </div>
                </div>

                {/* Airtel */}
                <div className={`bg-white p-5 rounded-xl border transition-all ${operators.airtel ? 'border-softPinkBorder shadow-subtle' : 'border-gray-200 bg-gray-50 opacity-75'}`}>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="font-bold text-lg text-red-600">Airtel</h3>
                            <span className={`px-2 py-0.5 rounded text-xs font-bold border ${operators.airtel ? 'bg-green-100 text-green-800 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
                                {operators.airtel ? 'LIVE' : 'DISABLED'}
                            </span>
                        </div>
                        <div className="flex flex-col items-center">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={operators.airtel} onChange={() => toggleOperator('airtel')} className="sr-only peer" />
                                <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-freshGreen"></div>
                            </label>
                        </div>
                    </div>
                    <ul className="text-xs space-y-2 text-mediumGray">
                        <li className="flex justify-between"><span>Coverage:</span> <span className="font-semibold text-charcoal">28M+ Devices</span></li>
                        <li className="flex justify-between"><span>Latency:</span> <span className="font-semibold text-charcoal">145ms</span></li>
                        <li className="flex justify-between"><span>RBM Agent:</span> <span className="font-semibold text-freshGreen">Verified</span></li>
                    </ul>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex gap-2">
                        <button disabled={!operators.airtel} className="flex-1 py-1.5 text-xs font-semibold bg-red-50 text-red-700 rounded hover:bg-red-100 disabled:bg-gray-100 disabled:text-gray-400">Test Route</button>
                        <button disabled={!operators.airtel} className="flex-1 py-1.5 text-xs font-semibold bg-gray-50 text-mediumGray rounded hover:bg-gray-100 disabled:bg-gray-100 disabled:text-gray-400">Logs</button>
                    </div>
                </div>

                {/* VI */}
                <div className={`bg-white p-5 rounded-xl border transition-all ${operators.vi ? 'border-softPinkBorder shadow-subtle' : 'border-gray-200 bg-gray-50 opacity-75'}`}>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="font-bold text-lg text-red-800">Vodafone Idea</h3>
                            <span className={`px-2 py-0.5 rounded text-xs font-bold border ${operators.vi ? 'bg-green-100 text-green-800 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
                                {operators.vi ? 'LIVE' : 'DISABLED'}
                            </span>
                        </div>
                        <div className="flex flex-col items-center">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={operators.vi} onChange={() => toggleOperator('vi')} className="sr-only peer" />
                                <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-freshGreen"></div>
                            </label>
                        </div>
                    </div>
                    <ul className="text-xs space-y-2 text-mediumGray">
                        <li className="flex justify-between"><span>Coverage:</span> <span className="font-semibold text-charcoal">18M+ Devices</span></li>
                        <li className="flex justify-between"><span>Latency:</span> <span className="font-semibold text-charcoal">180ms</span></li>
                        <li className="flex justify-between"><span>RBM Agent:</span> <span className="font-semibold text-freshGreen">Verified</span></li>
                    </ul>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex gap-2">
                        <button disabled={!operators.vi} className="flex-1 py-1.5 text-xs font-semibold bg-red-50 text-red-900 rounded hover:bg-red-100 disabled:bg-gray-100 disabled:text-gray-400">Test Route</button>
                        <button disabled={!operators.vi} className="flex-1 py-1.5 text-xs font-semibold bg-gray-50 text-mediumGray rounded hover:bg-gray-100 disabled:bg-gray-100 disabled:text-gray-400">Logs</button>
                    </div>
                </div>

                {/* BSNL - ACTIVATED */}
                <div className={`bg-white p-5 rounded-xl border transition-all ${operators.bsnl ? 'border-softPinkBorder shadow-subtle' : 'border-gray-200 bg-gray-50 opacity-75'}`}>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="font-bold text-lg text-orange-600">BSNL</h3>
                            <span className={`px-2 py-0.5 rounded text-xs font-bold border ${operators.bsnl ? 'bg-green-100 text-green-800 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
                                {operators.bsnl ? 'LIVE' : 'DISABLED'}
                            </span>
                        </div>
                        <div className="flex flex-col items-center">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={operators.bsnl} onChange={() => toggleOperator('bsnl')} className="sr-only peer" />
                                <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-freshGreen"></div>
                            </label>
                        </div>
                    </div>
                    <ul className="text-xs space-y-2 text-mediumGray">
                        <li className="flex justify-between"><span>Coverage:</span> <span className="font-semibold text-charcoal">8M+ Devices</span></li>
                        <li className="flex justify-between"><span>Latency:</span> <span className="font-semibold text-charcoal">195ms</span></li>
                        <li className="flex justify-between"><span>RBM Agent:</span> <span className="font-semibold text-freshGreen">Verified</span></li>
                    </ul>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex gap-2">
                        <button disabled={!operators.bsnl} className="flex-1 py-1.5 text-xs font-semibold bg-orange-50 text-orange-700 rounded hover:bg-orange-100 disabled:bg-gray-100 disabled:text-gray-400">Test Route</button>
                        <button disabled={!operators.bsnl} className="flex-1 py-1.5 text-xs font-semibold bg-gray-50 text-mediumGray rounded hover:bg-gray-100 disabled:bg-gray-100 disabled:text-gray-400">Logs</button>
                    </div>
                </div>
            </div>

            {/* Coverage Summary */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="font-bold text-charcoal mb-4">Estimated National RCS Coverage (2025)</h3>
                <div className="w-full bg-gray-100 rounded-full h-6 flex overflow-hidden border border-gray-200">
                    <div className="bg-blue-600 h-full flex items-center justify-center text-[10px] text-white font-bold" style={{width: '42%'}} title="Jio (42%)">JIO 42%</div>
                    <div className="bg-red-600 h-full flex items-center justify-center text-[10px] text-white font-bold" style={{width: '33%'}} title="Airtel (33%)">AIRTEL 33%</div>
                    <div className="bg-red-800 h-full flex items-center justify-center text-[10px] text-white font-bold" style={{width: '22%'}} title="VI (22%)">VI 22%</div>
                    <div className="bg-orange-500 h-full flex items-center justify-center text-[10px] text-white font-bold" style={{width: '3%'}} title="BSNL (3%)">3%</div>
                </div>
                <div className="flex justify-between text-xs text-mediumGray mt-3">
                    <span>Total Reachable Devices: <strong>84 Million</strong></span>
                    <span>Android Penetration: <strong>96%</strong></span>
                </div>
            </div>

            {/* Routing Logic & Failover */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <h3 className="font-bold text-charcoal mb-4">Intelligent Multi-Route Configuration</h3>
                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 font-semibold text-charcoal text-xs uppercase">
                                <tr>
                                    <th className="p-3">Prefix Series</th>
                                    <th className="p-3">Primary Carrier</th>
                                    <th className="p-3">Routing Priority (Failover Chain)</th>
                                    <th className="p-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-gray-700">
                                <tr>
                                    <td className="p-3 font-mono">98XX, 99XX</td>
                                    <td className="p-3 font-bold text-blue-700">Jio</td>
                                    <td className="p-3 flex items-center gap-1">
                                        <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs">Jio</span>
                                        <span className="text-gray-400">→</span>
                                        <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded text-xs">Airtel</span>
                                        <span className="text-gray-400">→</span>
                                        <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded text-xs">SMS</span>
                                    </td>
                                    <td className="p-3"><span className={`text-xs font-bold ${operators.jio ? 'text-freshGreen' : 'text-gray-400'}`}>{operators.jio ? '● Active' : '○ Inactive'}</span></td>
                                </tr>
                                <tr>
                                    <td className="p-3 font-mono">97XX, 96XX</td>
                                    <td className="p-3 font-bold text-red-600">Airtel</td>
                                    <td className="p-3 flex items-center gap-1">
                                        <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded text-xs">Airtel</span>
                                        <span className="text-gray-400">→</span>
                                        <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs">Jio</span>
                                        <span className="text-gray-400">→</span>
                                        <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded text-xs">SMS</span>
                                    </td>
                                    <td className="p-3"><span className={`text-xs font-bold ${operators.airtel ? 'text-freshGreen' : 'text-gray-400'}`}>{operators.airtel ? '● Active' : '○ Inactive'}</span></td>
                                </tr>
                                <tr>
                                    <td className="p-3 font-mono">95XX, 94XX</td>
                                    <td className="p-3 font-bold text-red-800">VI</td>
                                    <td className="p-3 flex items-center gap-1">
                                        <span className="bg-red-100 text-red-900 px-2 py-0.5 rounded text-xs">VI</span>
                                        <span className="text-gray-400">→</span>
                                        <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs">Jio</span>
                                        <span className="text-gray-400">→</span>
                                        <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded text-xs">SMS</span>
                                    </td>
                                    <td className="p-3"><span className={`text-xs font-bold ${operators.vi ? 'text-freshGreen' : 'text-gray-400'}`}>{operators.vi ? '● Active' : '○ Inactive'}</span></td>
                                </tr>
                                <tr>
                                    <td className="p-3 font-mono">92XX</td>
                                    <td className="p-3 font-bold text-orange-600">BSNL</td>
                                    <td className="p-3 flex items-center gap-1">
                                        <span className="bg-orange-100 text-orange-800 px-2 py-0.5 rounded text-xs">BSNL</span>
                                        <span className="text-gray-400">→</span>
                                        <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded text-xs">SMS</span>
                                    </td>
                                    <td className="p-3"><span className={`text-xs font-bold ${operators.bsnl ? 'text-freshGreen' : 'text-gray-400'}`}>{operators.bsnl ? '● Active' : '○ Inactive'}</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-charcoal text-white p-6 rounded-xl shadow-lg border border-gray-700 flex flex-col">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <span>📡</span> Live Operator Status
                    </h3>
                    <div className="space-y-4 flex-grow font-mono text-sm">
                        <div className="flex justify-between items-center border-b border-gray-600 pb-2">
                            <span>Google RBM API</span>
                            <span className="text-green-400 font-bold">ONLINE</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span>Jio Gateway</span>
                            <span className={operators.jio ? "text-green-400" : "text-gray-500"}>{operators.jio ? 'Stable (99.9%)' : 'Disconnected'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span>Airtel Gateway</span>
                            <span className={operators.airtel ? "text-green-400" : "text-gray-500"}>{operators.airtel ? 'Stable (99.8%)' : 'Disconnected'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span>VI Gateway</span>
                            <span className={operators.vi ? "text-green-400" : "text-gray-500"}>{operators.vi ? 'Stable (99.5%)' : 'Disconnected'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span>BSNL Gateway</span>
                            <span className={operators.bsnl ? "text-green-400" : "text-gray-500"}>{operators.bsnl ? 'Stable (98.9%)' : 'Disconnected'}</span>
                        </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-gray-600 text-xs text-gray-400">
                        Last Handshake: 12 seconds ago
                    </div>
                </div>
            </div>

            {/* Performance Dashboard */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="font-bold text-charcoal mb-4">RCS Performance by Carrier (Last 30 Days)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
                    {/* Jio Stats */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                        <h4 className="font-bold text-blue-800 mb-2">Jio Performance</h4>
                        <div className="space-y-1 text-gray-700">
                            <div className="flex justify-between"><span>Sent:</span> <span className="font-mono">1.2M</span></div>
                            <div className="flex justify-between"><span>Delivered:</span> <span className="font-mono font-bold">98.3%</span></div>
                            <div className="flex justify-between"><span>Read:</span> <span className="font-mono">71.7%</span></div>
                            <div className="flex justify-between"><span>Failed:</span> <span className="font-mono text-red-600">1.7%</span></div>
                        </div>
                    </div>
                    {/* Airtel Stats */}
                    <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                        <h4 className="font-bold text-red-800 mb-2">Airtel Performance</h4>
                        <div className="space-y-1 text-gray-700">
                            <div className="flex justify-between"><span>Sent:</span> <span className="font-mono">980K</span></div>
                            <div className="flex justify-between"><span>Delivered:</span> <span className="font-mono font-bold">96.4%</span></div>
                            <div className="flex justify-between"><span>Read:</span> <span className="font-mono">61.0%</span></div>
                            <div className="flex justify-between"><span>Failed:</span> <span className="font-mono text-red-600">3.6%</span></div>
                        </div>
                    </div>
                    {/* VI Stats */}
                    <div className="p-4 bg-red-50/50 rounded-lg border border-red-100">
                        <h4 className="font-bold text-red-900 mb-2">VI Performance</h4>
                        <div className="space-y-1 text-gray-700">
                            <div className="flex justify-between"><span>Sent:</span> <span className="font-mono">620K</span></div>
                            <div className="flex justify-between"><span>Delivered:</span> <span className="font-mono font-bold">95.2%</span></div>
                            <div className="flex justify-between"><span>Read:</span> <span className="font-mono">57.1%</span></div>
                            <div className="flex justify-between"><span>Failed:</span> <span className="font-mono text-red-600">4.8%</span></div>
                        </div>
                    </div>
                    {/* BSNL Stats - Updated */}
                    <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                        <h4 className="font-bold text-orange-800 mb-2">BSNL Performance</h4>
                        <div className="space-y-1 text-gray-700">
                            <div className="flex justify-between"><span>Sent:</span> <span className="font-mono">110K</span></div>
                            <div className="flex justify-between"><span>Delivered:</span> <span className="font-mono font-bold">94.1%</span></div>
                            <div className="flex justify-between"><span>Read:</span> <span className="font-mono">42.0%</span></div>
                            <div className="flex justify-between"><span>Failed:</span> <span className="font-mono text-red-600">5.9%</span></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feature Matrix */}
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="font-bold text-charcoal mb-4">Advanced Feature Support</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                        <thead className="bg-gray-100 text-charcoal">
                            <tr>
                                <th className="p-2">Feature</th>
                                <th className="p-2 text-center">Jio</th>
                                <th className="p-2 text-center">Airtel</th>
                                <th className="p-2 text-center">VI</th>
                                <th className="p-2 text-center">BSNL</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-gray-600">
                            <tr><td className="p-2 font-semibold">Rich Cards</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td></tr>
                            <tr><td className="p-2 font-semibold">Carousels</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td></tr>
                            <tr><td className="p-2 font-semibold">Suggested Actions</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td></tr>
                            <tr><td className="p-2 font-semibold">Video</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td><td className="p-2 text-center">✅</td></tr>
                            <tr><td className="p-2 font-semibold">Payments (GPay)</td><td className="p-2 text-center">⏳</td><td className="p-2 text-center">⏳</td><td className="p-2 text-center">⏳</td><td className="p-2 text-center">⏳</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default RcsOperatorIntegrationPage;
