
import React, { useState } from 'react';

const MODULES = [
    { name: 'Campaign Management', permissions: [
        { name: 'Create Campaigns', sa: true, res: true, child: true },
        { name: 'Approve Campaigns', sa: true, res: true, child: false },
        { name: 'View All Campaigns', sa: true, res: true, child: false },
        { name: 'Delete Campaigns', sa: true, res: true, child: true },
    ]},
    { name: 'Template Management', permissions: [
        { name: 'Create Templates', sa: true, res: true, child: true },
        { name: 'Submit to DLT/Meta', sa: true, res: true, child: true },
        { name: 'Manage Global Templates', sa: true, res: false, child: false },
    ]},
    { name: 'Account & User Management', permissions: [
        { name: 'Create Reseller Account', sa: true, res: false, child: false },
        { name: 'Create Child Account', sa: true, res: true, child: false },
        { name: 'Manage Account Settings', sa: true, res: true, child: true },
        { name: 'Suspend/Ban Account', sa: true, res: true, child: false },
        { name: 'Manage Team Members', sa: true, res: true, child: true },
    ]},
    { name: 'Financials & Billing', permissions: [
        { name: 'Set Master Pricing', sa: true, res: false, child: false },
        { name: 'Set Customer Pricing', sa: true, res: true, child: false },
        { name: 'View Global Revenue', sa: true, res: false, child: false },
        { name: 'View Reseller Revenue', sa: true, res: true, child: false },
        { name: 'Manage Invoices', sa: true, res: true, child: true },
        { name: 'Wallet Recharge', sa: true, res: true, child: true },
    ]},
    { name: 'Compliance & Logs', permissions: [
        { name: 'View System Audit Logs', sa: true, res: false, child: false },
        { name: 'View Account Audit Logs', sa: true, res: true, child: true },
        { name: 'Manage DLT Entities', sa: true, res: true, child: true },
        { name: 'White Label Platform', sa: true, res: true, child: false },
    ]}
];

const PermissionMatrixPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-charcoal">Role Permission Matrix</h2>
                        <p className="text-mediumGray text-sm">Comprehensive breakdown of access controls across the 3-tier hierarchy.</p>
                    </div>
                    <div className="relative">
                        <input 
                            type="text" 
                            placeholder="Search permissions..." 
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="pl-9 pr-4 py-2 border border-softPinkBorder rounded-lg text-sm focus:outline-none focus:border-vibrantPink"
                        />
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3 top-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead>
                            <tr className="bg-charcoal text-white uppercase text-xs">
                                <th className="p-4 rounded-tl-lg">Feature / Action</th>
                                <th className="p-4 text-center w-32 bg-gray-800">Super Admin</th>
                                <th className="p-4 text-center w-32 bg-gray-700">Reseller</th>
                                <th className="p-4 text-center w-32 bg-gray-600 rounded-tr-lg">Child Account</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MODULES.map((module, mIdx) => (
                                <React.Fragment key={mIdx}>
                                    <tr className="bg-palePink/50 border-b border-softPinkBorder">
                                        <td colSpan={4} className="p-3 font-bold text-charcoal">{module.name}</td>
                                    </tr>
                                    {module.permissions
                                        .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
                                        .map((perm, pIdx) => (
                                        <tr key={pIdx} className="border-b border-gray-100 hover:bg-softCream">
                                            <td className="p-3 pl-6 text-gray-700 font-medium">{perm.name}</td>
                                            <td className="p-3 text-center">
                                                {perm.sa ? <span className="text-freshGreen font-bold">✅</span> : <span className="text-gray-300">❌</span>}
                                            </td>
                                            <td className="p-3 text-center bg-gray-50/50">
                                                {perm.res ? <span className="text-freshGreen font-bold">✅</span> : <span className="text-gray-300">❌</span>}
                                            </td>
                                            <td className="p-3 text-center">
                                                {perm.child ? <span className="text-freshGreen font-bold">✅</span> : <span className="text-gray-300">❌</span>}
                                            </td>
                                        </tr>
                                    ))}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PermissionMatrixPage;
