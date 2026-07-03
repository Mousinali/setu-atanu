
import React from 'react';
import { useAccount } from '../../contexts/AccountContext';
import { Role } from '../../types';

const PricingRatesPage: React.FC = () => {
    const { products, accounts } = useAccount();
    const superAdmin = accounts.find(a => a.role === Role.SuperAdmin);
    const resellers = accounts.filter(a => a.role === Role.Reseller);

    return (
        <div className="space-y-8">
            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="text-lg font-semibold text-charcoal mb-4">Global Base Rates (Super Admin Control)</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-charcoal uppercase bg-palePink">
                            <tr>
                                <th className="px-4 py-2">Product</th>
                                <th className="px-4 py-2">Base Rate (₹)</th>
                                <th className="px-4 py-2">Min/Max Reseller Range (₹)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(p => {
                                const config = superAdmin?.pricingConfigs.find(pc => pc.productId === p.id);
                                return (
                                <tr key={p.id} className="border-b border-veryLightPink">
                                    <td className="px-4 py-2 font-medium">{p.name}</td>
                                    <td className="px-4 py-2 font-mono">{config?.baseRate.toFixed(4)}</td>
                                    <td className="px-4 py-2 font-mono">{config?.minResellerRate?.toFixed(2)} - {config?.maxResellerRate?.toFixed(2)}</td>
                                </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

             <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="text-lg font-semibold text-charcoal mb-4">Reseller Rates Management</h3>
                 {resellers.map(reseller => (
                    <div key={reseller.id} className="mb-6 last:mb-0 p-4 border border-dashed border-softPinkBorder rounded-lg">
                        <h4 className="font-bold text-charcoal mb-2">{reseller.companyName}</h4>
                        <table className="w-full text-sm text-left">
                             <thead className="text-xs text-charcoal uppercase bg-softCream">
                                <tr>
                                    <th className="px-4 py-2">Product</th>
                                    <th className="px-4 py-2">Base Rate</th>
                                    <th className="px-4 py-2">Reseller Rate</th>
                                    <th className="px-4 py-2">Your Margin</th>
                                </tr>
                            </thead>
                             <tbody>
                                {products.slice(0, 3).map(p => {
                                    const saConfig = superAdmin?.pricingConfigs.find(pc => pc.productId === p.id);
                                    const resellerConfig = reseller.pricingConfigs.find(pc => pc.productId === p.id);
                                    const margin = resellerConfig && saConfig ? ((resellerConfig.baseRate - saConfig.baseRate) / saConfig.baseRate) * 100 : 0;
                                    return (
                                        <tr key={p.id} className="border-b border-veryLightPink last:border-b-0">
                                            <td className="px-4 py-2">{p.name}</td>
                                            <td className="px-4 py-2 font-mono">₹{saConfig?.baseRate.toFixed(4)}</td>
                                            <td className="px-4 py-2 font-mono font-semibold">₹{resellerConfig?.baseRate.toFixed(4)}</td>
                                            <td className={`px-4 py-2 font-mono font-semibold ${margin >= 0 ? 'text-freshGreen' : 'text-softRed'}`}>{margin > 0 ? `+${margin.toFixed(0)}%` : `${margin.toFixed(0)}%`}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                 ))}
            </div>
        </div>
    );
};

export default PricingRatesPage;
