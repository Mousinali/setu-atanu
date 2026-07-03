
import React from 'react';

interface KnowledgeBasePageProps {
    activeLink: string;
}

// --- Content Components ---

const ProductManual: React.FC = () => (
    <div className="space-y-8">
        <div className="border-b border-softPinkBorder pb-4">
            <h3 className="text-3xl font-bold text-charcoal">Setu Unified CPaaS Platform - Product Manual v2.5</h3>
            <p className="text-mediumGray mt-2">Comprehensive documentation covering architecture, modules, compliance, and billing.</p>
        </div>

        {/* 1. Introduction */}
        <section className="space-y-4">
            <h4 className="text-xl font-bold text-vibrantPink">1. Platform Overview</h4>
            <p className="text-charcoal leading-relaxed">
                Setu is an enterprise-grade Communication Platform as a Service (CPaaS) designed to unify disparate communication channels into a single, cohesive interface. 
                It empowers businesses to engage customers via SMS, WhatsApp, RCS, Voice, and Email while ensuring strict adherence to regulatory compliance (TRAI/DLT, Meta Policies, GDPR).
            </p>
            <div className="bg-softCream p-4 rounded-lg border border-softPinkBorder">
                <h5 className="font-semibold text-charcoal mb-2">Key Value Propositions:</h5>
                <ul className="list-disc pl-5 space-y-1 text-sm text-mediumGray">
                    <li><strong>Unified Dashboard:</strong> Manage all campaigns and reports from one screen.</li>
                    <li><strong>Regulatory Compliance:</strong> Built-in DLT scrubbing, Meta template validation, and consent management.</li>
                    <li><strong>Reseller Hierarchy:</strong> Multi-tier account structure (Super Admin &gt; Reseller &gt; Child).</li>
                    <li><strong>Smart Routing:</strong> Intelligent failover logic for high delivery rates.</li>
                </ul>
            </div>
        </section>

        {/* 2. Modules */}
        <section className="space-y-6">
            <h4 className="text-xl font-bold text-vibrantPink">2. Communication Modules</h4>
            
            <div className="space-y-4">
                <h5 className="text-lg font-bold text-charcoal border-l-4 border-charcoal pl-3">2.1 Bulk SMS</h5>
                <p className="text-sm text-mediumGray">Direct integration with telecom operators via SMPP protocols. Supports high throughput (TPS).</p>
                <table className="w-full text-sm text-left border border-softPinkBorder rounded-lg overflow-hidden">
                    <thead className="bg-palePink text-charcoal font-semibold">
                        <tr><th className="p-2">Route Type</th><th className="p-2">Description</th><th className="p-2">Delivery Window</th></tr>
                    </thead>
                    <tbody className="divide-y divide-softPinkBorder">
                        <tr><td className="p-2 font-bold">Transactional</td><td className="p-2">OTPs, alerts, banking notifications. Delivered to DND numbers.</td><td className="p-2">24x7</td></tr>
                        <tr><td className="p-2 font-bold">Promotional</td><td className="p-2">Marketing offers. Blocked on DND numbers.</td><td className="p-2">10 AM - 9 PM</td></tr>
                        <tr><td className="p-2 font-bold">Service Implicit</td><td className="p-2">Essential updates (not OTPs) to existing customers.</td><td className="p-2">24x7</td></tr>
                    </tbody>
                </table>
            </div>

            <div className="space-y-4">
                <h5 className="text-lg font-bold text-charcoal border-l-4 border-whatsAppGreen pl-3">2.2 WhatsApp Business API</h5>
                <p className="text-sm text-mediumGray">Hosted via Meta BSPs. Supports session messages (24h window) and template messages.</p>
                <ul className="list-disc pl-5 text-sm text-mediumGray">
                    <li><strong>Conversation-Based Pricing:</strong> Charged per 24h session window (Marketing, Utility, Authentication, Service).</li>
                    <li><strong>Automation:</strong> Chatbots, quick replies, and list messages supported.</li>
                    <li><strong>Multi-Agent Inbox:</strong> Shared team inbox for customer support.</li>
                </ul>
            </div>

            <div className="space-y-4">
                <h5 className="text-lg font-bold text-charcoal border-l-4 border-blue-500 pl-3">2.3 Google RCS (Rich Communication Services)</h5>
                <p className="text-sm text-mediumGray">The next generation of SMS. Verified sender branding and rich media capabilities.</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div className="p-3 bg-offWhite border rounded-lg"><strong>Rich Cards:</strong> Single image/video with title & buttons.</div>
                    <div className="p-3 bg-offWhite border rounded-lg"><strong>Carousels:</strong> Swipeable cards (up to 10) for product catalogs.</div>
                    <div className="p-3 bg-offWhite border rounded-lg"><strong>Suggested Actions:</strong> One-tap buttons for URL, Dial, or Map.</div>
                </div>

                {/* --- RCS Operator Integration & Multi-Route Capability --- */}
                <div className="mt-6 space-y-6 border-t border-gray-200 pt-6">
                    <h4 className="font-bold text-charcoal text-md">RCS Operator Integration & Multi-Route Capability</h4>
                    
                    {/* Operator Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Jio */}
                        <div className="p-4 border rounded-lg bg-white shadow-sm">
                            <div className="flex justify-between mb-2">
                                <span className="font-bold text-blue-700">Jio (Reliance Jio)</span>
                                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded border border-green-200 font-bold">LIVE</span>
                            </div>
                            <ul className="text-xs space-y-1 text-gray-600">
                                <li><strong>Coverage:</strong> 35M+ Android devices</li>
                                <li><strong>Price:</strong> ₹0.60/msg (via Google RBM)</li>
                                <li><strong>Status:</strong> Active (Since June 2022)</li>
                                <li><strong>Unique:</strong> VoLTE integration, Call-to-action</li>
                            </ul>
                        </div>
                        {/* Airtel */}
                        <div className="p-4 border rounded-lg bg-white shadow-sm">
                            <div className="flex justify-between mb-2">
                                <span className="font-bold text-red-600">Airtel</span>
                                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded border border-green-200 font-bold">LIVE</span>
                            </div>
                            <ul className="text-xs space-y-1 text-gray-600">
                                <li><strong>Coverage:</strong> 28M+ Android devices</li>
                                <li><strong>Price:</strong> ₹0.60/msg (via Google RBM)</li>
                                <li><strong>Status:</strong> Active (Since March 2023)</li>
                                <li><strong>Unique:</strong> Location-based rich cards</li>
                            </ul>
                        </div>
                        {/* VI */}
                        <div className="p-4 border rounded-lg bg-white shadow-sm">
                            <div className="flex justify-between mb-2">
                                <span className="font-bold text-red-800">Vodafone Idea (VI)</span>
                                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded border border-green-200 font-bold">LIVE</span>
                            </div>
                            <ul className="text-xs space-y-1 text-gray-600">
                                <li><strong>Coverage:</strong> 18M+ Android devices</li>
                                <li><strong>Price:</strong> ₹0.60/msg (via Google RBM)</li>
                                <li><strong>Status:</strong> Active (Since Sept 2023)</li>
                                <li><strong>Unique:</strong> Metro reach, Callback buttons</li>
                            </ul>
                        </div>
                        {/* BSNL */}
                        <div className="p-4 border rounded-lg bg-white shadow-sm">
                            <div className="flex justify-between mb-2">
                                <span className="font-bold text-orange-600">BSNL</span>
                                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded border border-yellow-200 font-bold">PILOT</span>
                            </div>
                            <ul className="text-xs space-y-1 text-gray-600">
                                <li><strong>Coverage:</strong> 8M+ Android devices (Growing)</li>
                                <li><strong>Price:</strong> ₹0.50/msg (Govt Pricing)</li>
                                <li><strong>Status:</strong> Rolling out (2024+)</li>
                                <li><strong>Unique:</strong> Govt entity prioritization</li>
                            </ul>
                        </div>
                    </div>

                    {/* Coverage Summary */}
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <h5 className="font-semibold text-charcoal text-sm mb-3">Estimated National RCS Coverage (2025)</h5>
                        <div className="w-full bg-gray-200 rounded-full h-4 flex overflow-hidden">
                            <div className="bg-blue-600 h-4" style={{width: '42%'}} title="Jio (42%)"></div>
                            <div className="bg-red-600 h-4" style={{width: '33%'}} title="Airtel (33%)"></div>
                            <div className="bg-red-800 h-4" style={{width: '22%'}} title="VI (22%)"></div>
                            <div className="bg-orange-500 h-4" style={{width: '3%'}} title="BSNL (3%)"></div>
                        </div>
                        <div className="flex flex-wrap justify-between text-xs text-gray-500 mt-2 gap-2">
                            <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-600 rounded-full"></div> Jio (35M)</span>
                            <span className="flex items-center gap-1"><div className="w-2 h-2 bg-red-600 rounded-full"></div> Airtel (28M)</span>
                            <span className="flex items-center gap-1"><div className="w-2 h-2 bg-red-800 rounded-full"></div> VI (18M)</span>
                            <span className="flex items-center gap-1"><div className="w-2 h-2 bg-orange-500 rounded-full"></div> BSNL (3M)</span>
                        </div>
                        <p className="text-center text-xs font-bold mt-2 text-charcoal">Total Reach: ~84M Devices (87% of Android Market)</p>
                    </div>

                    {/* Intelligent Routing Logic */}
                    <div>
                        <h5 className="font-semibold text-charcoal text-sm mb-3">Intelligent Multi-Route Operator Integration</h5>
                        <p className="text-xs text-mediumGray mb-3">Setu automatically routes RCS messages to the correct carrier based on the recipient's phone number prefix, with automatic failover.</p>
                        <div className="overflow-x-auto border rounded-lg border-gray-200">
                            <table className="w-full text-xs text-left">
                                <thead className="bg-gray-100 font-semibold text-charcoal">
                                    <tr>
                                        <th className="p-2">Prefix Series</th>
                                        <th className="p-2">Carrier</th>
                                        <th className="p-2">Priority</th>
                                        <th className="p-2">Fallback Logic</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-gray-600 bg-white">
                                    <tr><td className="p-2">98XX, 99XX</td><td className="p-2 font-bold text-blue-700">Jio</td><td className="p-2">Primary</td><td className="p-2">Airtel → VI → SMS</td></tr>
                                    <tr><td className="p-2">97XX, 96XX</td><td className="p-2 font-bold text-red-600">Airtel</td><td className="p-2">Primary</td><td className="p-2">Jio → VI → SMS</td></tr>
                                    <tr><td className="p-2">95XX, 94XX</td><td className="p-2 font-bold text-red-800">VI</td><td className="p-2">Primary</td><td className="p-2">Jio → Airtel → SMS</td></tr>
                                    <tr><td className="p-2">92XX</td><td className="p-2 font-bold text-orange-600">BSNL</td><td className="p-2">Primary</td><td className="p-2">Jio → Airtel → SMS</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Integration Status */}
                    <div className="bg-gray-800 text-gray-100 p-4 rounded-lg font-mono text-xs shadow-md">
                        <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                            <span>🔧</span> System Status: Operator Handshakes
                        </h5>
                        <div className="space-y-2">
                            <div className="flex justify-between border-b border-gray-700 pb-1"><span>Google RBM Agent:</span> <span className="text-green-400 font-bold">VERIFIED (agent-setu-xyz)</span></div>
                            <div className="flex justify-between"><span>[Jio Endpoint]:</span> <span className="text-green-400">ACTIVE (Latency: 120ms)</span></div>
                            <div className="flex justify-between"><span>[Airtel Endpoint]:</span> <span className="text-green-400">ACTIVE (Latency: 145ms)</span></div>
                            <div className="flex justify-between"><span>[VI Endpoint]:</span> <span className="text-green-400">ACTIVE (Latency: 180ms)</span></div>
                            <div className="flex justify-between"><span>[BSNL Gateway]:</span> <span className="text-yellow-400">PILOT (Latency: 320ms)</span></div>
                        </div>
                    </div>

                    {/* Feature Matrix */}
                    <div>
                        <h5 className="font-semibold text-charcoal text-sm mb-3">Advanced Feature Support by Carrier</h5>
                        <div className="overflow-x-auto">
                            <table className="w-full text-xs text-left border rounded-lg border-gray-200">
                                <thead className="bg-gray-100 text-charcoal">
                                    <tr>
                                        <th className="p-2">Feature</th>
                                        <th className="p-2">Jio</th>
                                        <th className="p-2">Airtel</th>
                                        <th className="p-2">VI</th>
                                        <th className="p-2">BSNL</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 bg-white text-gray-600">
                                    <tr><td className="p-2 font-medium">Rich Cards</td><td className="p-2">✅</td><td className="p-2">✅</td><td className="p-2">✅</td><td className="p-2">✅</td></tr>
                                    <tr><td className="p-2 font-medium">Carousels</td><td className="p-2">✅</td><td className="p-2">✅</td><td className="p-2">✅</td><td className="p-2">⏳ Pilot</td></tr>
                                    <tr><td className="p-2 font-medium">Suggested Actions</td><td className="p-2">✅</td><td className="p-2">✅</td><td className="p-2">✅</td><td className="p-2">✅</td></tr>
                                    <tr><td className="p-2 font-medium">Video</td><td className="p-2">✅</td><td className="p-2">✅</td><td className="p-2">✅</td><td className="p-2">⏳ Coming</td></tr>
                                    <tr><td className="p-2 font-medium">Payments (GPay)</td><td className="p-2">⏳ Coming</td><td className="p-2">⏳ Coming</td><td className="p-2">⏳ Coming</td><td className="p-2">❌</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* --- START NEW RCS ANALYTICS SECTION --- */}
                <div className="mt-8 space-y-6 border-t border-gray-200 pt-6">
                    <h4 className="font-bold text-charcoal text-lg">RCS Analytics & Reporting Dashboard</h4>
                    
                    {/* Real-time Metrics */}
                    <div className="bg-charcoal text-white p-5 rounded-xl shadow-lg">
                        <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
                            <h5 className="font-bold flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                Real-Time RCS Metrics
                            </h5>
                            <span className="text-xs text-gray-400">Auto-refresh: 30s</span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div><p className="text-gray-400 text-xs">Total Sent</p><p className="font-mono font-bold text-lg">1.2M</p></div>
                            <div><p className="text-gray-400 text-xs">Delivery Rate</p><p className="font-mono font-bold text-lg text-green-400">98.2%</p></div>
                            <div><p className="text-gray-400 text-xs">Read Rate</p><p className="font-mono font-bold text-lg text-blue-400">65.4%</p></div>
                            <div><p className="text-gray-400 text-xs">Engagement</p><p className="font-mono font-bold text-lg text-warmAmber">12.8%</p></div>
                        </div>
                    </div>

                    {/* Carrier Specific Analytics */}
                    <div>
                        <h5 className="font-bold text-charcoal mb-3">Carrier-Specific Performance</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Jio */}
                            <div className="border border-softPinkBorder rounded-lg p-4 bg-white">
                                <h6 className="font-bold text-blue-700 mb-2">Jio Performance</h6>
                                <ul className="text-xs space-y-1 text-gray-600">
                                    <li className="flex justify-between"><span>Delivery:</span> <b>99.1%</b></li>
                                    <li className="flex justify-between"><span>Read Rate:</span> <b>70.2%</b></li>
                                    <li className="flex justify-between"><span>CTR:</span> <b>15.4%</b></li>
                                    <li className="flex justify-between"><span>Latency:</span> <b>1.2s</b></li>
                                </ul>
                            </div>
                            {/* Airtel */}
                            <div className="border border-softPinkBorder rounded-lg p-4 bg-white">
                                <h6 className="font-bold text-red-600 mb-2">Airtel Performance</h6>
                                <ul className="text-xs space-y-1 text-gray-600">
                                    <li className="flex justify-between"><span>Delivery:</span> <b>97.5%</b></li>
                                    <li className="flex justify-between"><span>Read Rate:</span> <b>62.1%</b></li>
                                    <li className="flex justify-between"><span>CTR:</span> <b>11.8%</b></li>
                                    <li className="flex justify-between"><span>Latency:</span> <b>1.8s</b></li>
                                </ul>
                            </div>
                            {/* VI */}
                            <div className="border border-softPinkBorder rounded-lg p-4 bg-white">
                                <h6 className="font-bold text-red-800 mb-2">VI Performance</h6>
                                <ul className="text-xs space-y-1 text-gray-600">
                                    <li className="flex justify-between"><span>Delivery:</span> <b>96.8%</b></li>
                                    <li className="flex justify-between"><span>Read Rate:</span> <b>58.5%</b></li>
                                    <li className="flex justify-between"><span>CTR:</span> <b>9.2%</b></li>
                                    <li className="flex justify-between"><span>Latency:</span> <b>2.5s</b></li>
                                </ul>
                            </div>
                            {/* BSNL */}
                            <div className="border border-softPinkBorder rounded-lg p-4 bg-white">
                                <h6 className="font-bold text-orange-600 mb-2">BSNL Performance (Pilot)</h6>
                                <ul className="text-xs space-y-1 text-gray-600">
                                    <li className="flex justify-between"><span>Delivery:</span> <b>92.0%</b></li>
                                    <li className="flex justify-between"><span>Read Rate:</span> <b>45.0%</b></li>
                                    <li className="flex justify-between"><span>Engagement:</span> <b>Low</b></li>
                                    <li className="flex justify-between"><span>Latency:</span> <b>4.1s</b></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Engagement Funnel */}
                    <div className="bg-softCream p-5 rounded-xl border border-softPinkBorder">
                        <h5 className="font-bold text-charcoal mb-4">Engagement Funnel Analysis</h5>
                        <div className="space-y-2">
                            <div className="relative h-8 bg-blue-100 rounded flex items-center px-3 overflow-hidden">
                                <div className="absolute top-0 left-0 h-full bg-blue-500 opacity-20" style={{width: '100%'}}></div>
                                <span className="relative z-10 text-xs font-bold w-32">Sent</span>
                                <span className="relative z-10 text-xs">5,000 (100%)</span>
                            </div>
                            <div className="relative h-8 bg-blue-100 rounded flex items-center px-3 overflow-hidden" style={{width: '97.8%'}}>
                                <div className="absolute top-0 left-0 h-full bg-blue-600 opacity-30" style={{width: '100%'}}></div>
                                <span className="relative z-10 text-xs font-bold w-32">Delivered</span>
                                <span className="relative z-10 text-xs">4,890 (97.8%)</span>
                            </div>
                            <div className="relative h-8 bg-blue-100 rounded flex items-center px-3 overflow-hidden" style={{width: '71.4%'}}>
                                <div className="absolute top-0 left-0 h-full bg-blue-700 opacity-40" style={{width: '100%'}}></div>
                                <span className="relative z-10 text-xs font-bold w-32">Read</span>
                                <span className="relative z-10 text-xs">3,500 (71.4%)</span>
                            </div>
                            <div className="relative h-8 bg-blue-100 rounded flex items-center px-3 overflow-hidden" style={{width: '35%'}}>
                                <div className="absolute top-0 left-0 h-full bg-blue-800 opacity-50" style={{width: '100%'}}></div>
                                <span className="relative z-10 text-xs font-bold w-32">Interacted</span>
                                <span className="relative z-10 text-xs">1,750 (35.0%)</span>
                            </div>
                        </div>
                    </div>

                    {/* Message Type Analytics */}
                    <div>
                        <h5 className="font-bold text-charcoal mb-3">Message Type Analytics</h5>
                        <div className="overflow-x-auto">
                            <table className="w-full text-xs text-left border rounded-lg border-gray-200">
                                <thead className="bg-palePink text-charcoal">
                                    <tr>
                                        <th className="p-2">Type</th>
                                        <th className="p-2">View Rate</th>
                                        <th className="p-2">Engagement</th>
                                        <th className="p-2">Top Interaction</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 bg-white text-gray-600">
                                    <tr><td className="p-2 font-medium">Rich Card</td><td className="p-2">68%</td><td className="p-2">12% CTR</td><td className="p-2">CTA Button Click</td></tr>
                                    <tr><td className="p-2 font-medium">Carousel</td><td className="p-2">72%</td><td className="p-2">45% Swipe</td><td className="p-2">Card #2 View</td></tr>
                                    <tr><td className="p-2 font-medium">Suggested Action</td><td className="p-2">60%</td><td className="p-2">18% Tap</td><td className="p-2">Reply Chip "Yes"</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Export Options */}
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex justify-between items-center">
                        <div>
                            <h5 className="font-bold text-charcoal text-sm">Export Reports</h5>
                            <p className="text-xs text-gray-500">Download detailed logs and analytics.</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1 rounded text-xs font-semibold hover:bg-gray-100">CSV</button>
                            <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1 rounded text-xs font-semibold hover:bg-gray-100">Excel</button>
                            <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1 rounded text-xs font-semibold hover:bg-gray-100">PDF</button>
                        </div>
                    </div>
                </div>
                {/* --- END NEW RCS ANALYTICS SECTION --- */}
                
            </div>
        </section>

        {/* 3. Architecture */}
        <section className="space-y-4">
            <h4 className="text-xl font-bold text-vibrantPink">3. System Architecture & Hierarchy</h4>
            <p className="text-charcoal text-sm">Setu uses a strict hierarchical model for account management and billing inheritance.</p>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <div className="flex flex-col items-center space-y-4 relative">
                    <div className="w-48 p-3 bg-charcoal text-white rounded text-center font-bold z-10">Super Admin (Setu)</div>
                    <div className="h-8 w-0.5 bg-gray-300"></div>
                    <div className="w-48 p-3 bg-orchidPurple text-white rounded text-center font-bold z-10">Reseller Account</div>
                    <div className="h-8 w-0.5 bg-gray-300"></div>
                    <div className="flex gap-8">
                        <div className="w-48 p-3 bg-brightBlue text-white rounded text-center font-bold">Child Account A</div>
                        <div className="w-48 p-3 bg-brightBlue text-white rounded text-center font-bold">Child Account B</div>
                    </div>
                </div>
            </div>
            <ul className="list-disc pl-5 text-sm text-mediumGray mt-4">
                <li><strong>Super Admin:</strong> Defines global base rates and connects to upstream providers (SMPP/HTTP).</li>
                <li><strong>Reseller:</strong> Buys credits at base rate, sets markup margin, and sells to Child accounts. White-labeling available.</li>
                <li><strong>Child Account:</strong> End-user interface for campaign creation. Cannot create sub-accounts.</li>
            </ul>
        </section>

        {/* 4. Billing */}
        <section className="space-y-4">
            <h4 className="text-xl font-bold text-vibrantPink">4. Wallet & Billing System</h4>
            <div className="bg-white p-4 rounded-lg border border-softPinkBorder shadow-sm">
                <h5 className="font-bold text-charcoal mb-2">Pre-paid Wallet Logic</h5>
                <p className="text-sm text-mediumGray mb-3">The platform operates on a pre-paid credit deduction model to minimize financial risk.</p>
                <ol className="list-decimal pl-5 space-y-2 text-sm text-mediumGray">
                    <li><strong>Top-up:</strong> Reseller/Child adds funds via Payment Gateway or Bank Transfer.</li>
                    <li><strong>Credit Locking:</strong> When a campaign is scheduled, the estimated cost is "locked" (deducted tentatively).</li>
                    <li><strong>Reconciliation:</strong> After delivery report generation (max 48h), actual cost is calculated. Failed/Undelivered credits are refunded based on policy.</li>
                    <li><strong>Low Balance Alert:</strong> Automated email/SMS triggers when wallet drops below threshold.</li>
                </ol>
            </div>
        </section>

        {/* 5. Compliance */}
        <section className="space-y-4">
            <h4 className="text-xl font-bold text-vibrantPink">5. Compliance & Security</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-softCream rounded-lg">
                    <h5 className="font-bold text-charcoal mb-1">Data Security</h5>
                    <ul className="list-disc pl-5 text-xs text-mediumGray space-y-1">
                        <li>Data Encryption at Rest (AES-256)</li>
                        <li>TLS 1.2/1.3 for Data in Transit</li>
                        <li>Role-Based Access Control (RBAC)</li>
                        <li>Audit Logs for all critical actions</li>
                    </ul>
                </div>
                <div className="p-4 bg-softCream rounded-lg">
                    <h5 className="font-bold text-charcoal mb-1">Regulatory</h5>
                    <ul className="list-disc pl-5 text-xs text-mediumGray space-y-1">
                        <li><strong>DLT (India):</strong> Entity/Header/Template scrubbing APIs integration.</li>
                        <li><strong>GDPR:</strong> Right to be forgotten (Anonymize contacts).</li>
                        <li><strong>NDNC:</strong> Automated scrubbing against National Do Not Call registry.</li>
                    </ul>
                </div>
            </div>
        </section>
    </div>
);

const GettingStarted: React.FC = () => (
    <div className="space-y-6">
        <h3 className="text-2xl font-bold text-charcoal">Welcome to Setu Portal</h3>
        <p className="text-mediumGray leading-relaxed">
            Setu is your centralized Communication Platform as a Service (CPaaS) portal. 
            It unifies Bulk SMS, WhatsApp Business, Google RCS, Voice, and Email into a single, cohesive interface.
        </p>
        
        <div className="bg-softCream p-6 rounded-xl border border-softPinkBorder">
            <h4 className="text-lg font-semibold text-charcoal mb-4">Quick Start Steps</h4>
            <ol className="list-decimal pl-5 space-y-3 text-mediumGray">
                <li><strong>Complete Profile:</strong> Go to the Profile section to update your company details.</li>
                <li><strong>Compliance Setup:</strong> Navigate to <em>Header & DLT Management</em> to register your entity (Mandatory for SMS/Voice in India).</li>
                <li><strong>Add Credits:</strong> Visit <em>Account & Billing</em> to top up your wallet.</li>
                <li><strong>Create Campaign:</strong> Select a channel from the sidebar and click "Create Campaign".</li>
            </ol>
        </div>
    </div>
);

const WhatsAppBestPractices: React.FC = () => (
    <div className="space-y-6">
        <h3 className="text-xl font-bold text-charcoal">WhatsApp Business API Best Practices</h3>
        
        <section>
            <h4 className="font-semibold text-charcoal mb-2">1. Opt-in Management</h4>
            <p className="text-mediumGray text-sm mb-4">
                Only message users who have explicitly opted in. Third-party lists or DND-scrubbed lists are 
                <span className="text-softRed font-bold"> NOT </span> sufficient for WhatsApp compliance.
            </p>
        </section>

        <section>
            <h4 className="font-semibold text-charcoal mb-2">2. Template Quality</h4>
            <ul className="list-disc pl-5 space-y-2 text-sm text-mediumGray">
                <li>Ensure templates are grammatically correct.</li>
                <li>Avoid overly promotional language in "Utility" templates.</li>
                <li>Use variable samples during creation to speed up approval.</li>
            </ul>
        </section>

        <div className="bg-palePink p-4 rounded-lg border border-softPinkBorder">
            <h4 className="font-bold text-vibrantPink text-sm mb-2">CRITICAL: Quality Rating</h4>
            <p className="text-xs text-charcoal">
                Meta assigns a quality rating (Green/Yellow/Red) to your phone number based on user block rates and reports.
                If your rating hits <strong>Red</strong>, your messaging limits will be reduced immediately.
            </p>
        </div>
    </div>
);

const SmsBestPractices: React.FC = () => (
    <div className="space-y-6">
        <h3 className="text-xl font-bold text-charcoal">Bulk SMS & DLT Guidelines</h3>
        
        <section>
            <h4 className="font-semibold text-charcoal mb-2">DLT Registration (TRAI Mandate)</h4>
            <p className="text-mediumGray text-sm mb-4">
                Every enterprise must register as a Principal Entity on a DLT portal (Jio, Airtel, etc.).
                You must also register your <strong>Headers (Sender IDs)</strong> and <strong>Content Templates</strong>.
            </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-freshGreen/30 bg-veryLightGreen/30 rounded-lg">
                <h5 className="font-bold text-freshGreen text-sm mb-1">Transactional</h5>
                <p className="text-xs text-mediumGray">For OTPs and alerts. Delivered 24/7 to all numbers.</p>
            </div>
            <div className="p-4 border border-warmAmber/30 bg-veryLightAmber/30 rounded-lg">
                <h5 className="font-bold text-warmAmber text-sm mb-1">Promotional</h5>
                <p className="text-xs text-mediumGray">Marketing offers. Delivered 10am-9pm only. DND numbers blocked.</p>
            </div>
        </div>
    </div>
);

const RcsBestPractices: React.FC = () => (
    <div className="space-y-6">
        <h3 className="text-xl font-bold text-charcoal">Google RCS (RBM) Design Guide</h3>
        <p className="text-mediumGray text-sm">RCS offers a rich app-like experience within the native messaging app. Use it to drive engagement.</p>
        
        <div className="space-y-4 mt-4">
            <div className="border-l-4 border-vibrantPink pl-4">
                <h4 className="font-bold text-charcoal text-sm">Rich Cards</h4>
                <p className="text-xs text-mediumGray mt-1">Use high-resolution images (min height 112dp). Keep titles short (under 80 chars).</p>
            </div>
            <div className="border-l-4 border-vibrantPink pl-4">
                <h4 className="font-bold text-charcoal text-sm">Carousels</h4>
                <p className="text-xs text-mediumGray mt-1">Great for catalogs. Minimum 2 cards, Maximum 10 cards. Ensure uniform image aspect ratios.</p>
            </div>
            <div className="border-l-4 border-vibrantPink pl-4">
                <h4 className="font-bold text-charcoal text-sm">Suggested Actions</h4>
                <p className="text-xs text-mediumGray mt-1">"Dialer Action", "View Location", and "Open URL" drive higher CTR than plain text links.</p>
            </div>
        </div>
    </div>
);

const BspOnboarding: React.FC = () => (
    <div className="space-y-6">
        <h3 className="text-xl font-bold text-charcoal">BSP Onboarding Guide (WhatsApp)</h3>
        <p className="text-mediumGray text-sm">To use WhatsApp Business API, you must connect via a Meta Business Solution Provider (BSP).</p>
        
        <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
            <ol className="relative border-l border-gray-200">                  
                <li className="mb-10 ml-6">            
                    <span className="absolute flex items-center justify-center w-6 h-6 bg-vibrantPink rounded-full -left-3 ring-8 ring-white text-white text-xs font-bold">1</span>
                    <h3 className="flex items-center mb-1 text-lg font-semibold text-charcoal">Facebook Business Verification</h3>
                    <p className="mb-4 text-base font-normal text-mediumGray">Upload incorporation documents to Meta Business Manager to verify your legal entity.</p>
                </li>
                <li className="mb-10 ml-6">
                    <span className="absolute flex items-center justify-center w-6 h-6 bg-vibrantPink rounded-full -left-3 ring-8 ring-white text-white text-xs font-bold">2</span>
                    <h3 className="mb-1 text-lg font-semibold text-charcoal">Phone Number Selection</h3>
                    <p className="text-base font-normal text-mediumGray">Choose a clean phone number not currently registered on WhatsApp App (Consumer/Business App).</p>
                </li>
                <li className="ml-6">
                    <span className="absolute flex items-center justify-center w-6 h-6 bg-vibrantPink rounded-full -left-3 ring-8 ring-white text-white text-xs font-bold">3</span>
                    <h3 className="mb-1 text-lg font-semibold text-charcoal">Embedded Signup</h3>
                    <p className="text-base font-normal text-mediumGray">Use the "BSP Onboarding" page in this portal to trigger the Embedded Signup flow.</p>
                </li>
            </ol>
        </div>
    </div>
);

const ComplianceGeneral: React.FC = () => (
    <div className="space-y-6">
        <h3 className="text-xl font-bold text-charcoal">General Compliance Guidelines</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border border-softPinkBorder rounded-lg overflow-hidden">
                <thead className="bg-palePink text-charcoal uppercase text-xs">
                    <tr>
                        <th className="px-6 py-3">Regulation</th>
                        <th className="px-6 py-3">Applicable Channels</th>
                        <th className="px-6 py-3">Key Requirement</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-softPinkBorder">
                    <tr>
                        <td className="px-6 py-4 font-bold">TCCCPR 2018 (DLT)</td>
                        <td className="px-6 py-4">SMS, Voice</td>
                        <td className="px-6 py-4">Principal Entity Registration & Template Scrubbing</td>
                    </tr>
                    <tr>
                        <td className="px-6 py-4 font-bold">WhatsApp Business Policy</td>
                        <td className="px-6 py-4">WhatsApp</td>
                        <td className="px-6 py-4">Opt-in Consent & 24h Service Window</td>
                    </tr>
                    <tr>
                        <td className="px-6 py-4 font-bold">Google RBM Policy</td>
                        <td className="px-6 py-4">RCS</td>
                        <td className="px-6 py-4">Business Verification & Agent Branding</td>
                    </tr>
                    <tr>
                        <td className="px-6 py-4 font-bold">GDPR / DPDP Act</td>
                        <td className="px-6 py-4">All</td>
                        <td className="px-6 py-4">Data Privacy, Right to be Forgotten</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
);

const PlaceholderContent: React.FC<{ title: string }> = ({ title }) => (
    <div className="text-center py-12">
        <div className="bg-softCream p-4 rounded-full inline-block mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-vibrantPink opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        </div>
        <h3 className="text-xl font-bold text-charcoal mb-2">{title}</h3>
        <p className="text-mediumGray">Detailed documentation for this section is being prepared. Please check back shortly.</p>
    </div>
);

// --- Main Page Component ---

const KnowledgeBasePage: React.FC<KnowledgeBasePageProps> = ({ activeLink }) => {
    // Extract the last part of the link to determine content
    const currentTopic = activeLink.split(':').pop()?.trim() || 'Product Manual';

    const renderTopicContent = () => {
        switch (currentTopic) {
            case 'Product Manual': return <ProductManual />;
            case 'Getting Started Guide': return <GettingStarted />;
            case 'WhatsApp Best Practices': return <WhatsAppBestPractices />;
            case 'SMS Best Practices': return <SmsBestPractices />;
            case 'RCS Best Practices': return <RcsBestPractices />;
            case 'BSP Onboarding Guide': return <BspOnboarding />;
            case 'Compliance Guidelines': return <ComplianceGeneral />;
            
            // Map others to placeholders for now or generic renders
            case 'Voice/IVR Best Practices': return <PlaceholderContent title="Voice & IVR Best Practices" />;
            case 'Email Best Practices': return <PlaceholderContent title="Email Deliverability Guide" />;
            case 'Template Creation Best Practices': return <PlaceholderContent title="Template Design Guide" />;
            case 'User Guides & Tutorials': return <PlaceholderContent title="User Tutorials" />;
            case 'FAQs': return <PlaceholderContent title="Frequently Asked Questions" />;
            case 'Troubleshooting': return <PlaceholderContent title="Troubleshooting & Errors" />;
            case 'Templates Library': return <PlaceholderContent title="Template Gallery" />;
            case 'External Resources': return <PlaceholderContent title="External Regulatory Links" />;
            
            default: return <ProductManual />;
        }
    };

    const handleDownload = () => {
        alert(`Downloading "${currentTopic}.pdf"...`);
    };

    return (
        <div className="bg-white rounded-xl border border-softPinkBorder shadow-subtle min-h-[calc(100vh-140px)] flex flex-col animate-fade-in">
            {/* Toolbar */}
            <div className="flex justify-between items-center p-6 border-b border-softPinkBorder bg-softCream rounded-t-xl">
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">{currentTopic}</h2>
                    <p className="text-sm text-mediumGray">Setu Knowledge Base & Documentation</p>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={() => window.print()}
                        className="p-2 text-mediumGray hover:text-charcoal hover:bg-white rounded-lg transition-colors border border-transparent hover:border-gray-200"
                        title="Print"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                    </button>
                    <button 
                        onClick={handleDownload}
                        className="flex items-center gap-2 bg-vibrantPink text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-darkMagenta transition-colors shadow-sm"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4-4m0 0L8 8m4-4v12" /></svg>
                        Download PDF
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-grow p-8 lg:p-12 max-w-4xl mx-auto w-full">
                <article className="prose prose-pink max-w-none">
                    {renderTopicContent()}
                </article>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-softPinkBorder bg-gray-50 rounded-b-xl flex justify-between text-xs text-mediumGray">
                <span>Last Updated: Today</span>
                <span>© 2025 Setu Communications. All rights reserved.</span>
            </div>
        </div>
    );
};

export default KnowledgeBasePage;
