
import React from 'react';
import { useAccount } from '../../contexts/AccountContext';
import StatCard from '../StatCard';
import AccountNode from '../AccountNode';
import { Role } from '../../types';

interface AccountOverviewProps {
  setActiveLink: (link: string) => void;
}

const AccountOverview: React.FC<AccountOverviewProps> = ({ setActiveLink }) => {
    const { accounts, currentAccount } = useAccount();

    const totalResellers = accounts.filter(a => a.role === Role.Reseller).length;
    const activeResellers = accounts.filter(a => a.role === Role.Reseller && a.status === 'Active').length;
    const totalChildAccounts = accounts.filter(a => a.role === Role.ChildAccount).length;
    const superAdminAccount = accounts.find(a => a.role === Role.SuperAdmin);

    const summaryStats = [
        { title: 'Total Resellers', value: totalResellers.toString(), change: '', changeType: 'increase' },
        { title: 'Active Resellers', value: activeResellers.toString(), change: '', changeType: 'increase' },
        { title: 'Total Child Accounts', value: totalChildAccounts.toString(), change: '', changeType: 'increase' },
        { title: 'Total Wallet Value', value: '₹' + accounts.reduce((sum, acc) => sum + acc.walletBalance, 0).toLocaleString('en-IN'), change: '', changeType: 'increase' },
    ];

    return (
        <div className="space-y-8">
            {currentAccount?.role === Role.SuperAdmin && (
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {summaryStats.map(stat => (
                        <div key={stat.title} className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                            <p className="text-sm font-medium text-mediumGray mb-2">{stat.title}</p>
                            <p className="text-3xl font-bold text-charcoal">{stat.value}</p>
                        </div>
                    ))}
                </section>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Balance Movement Graph (Last 30 Days)</h3>
                        <div className="flex items-center justify-center h-48 bg-palePink/50 rounded-lg border-2 border-dashed border-lightRose text-mediumGray">
                            Graph Placeholder
                        </div>
                    </div>

                    {currentAccount?.role === Role.SuperAdmin && superAdminAccount && (
                         <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                            <h3 className="text-lg font-semibold text-charcoal mb-4">Account Hierarchy (Super Admin View)</h3>
                            <div className="space-y-2">
                               <AccountNode account={superAdminAccount} level={0} />
                            </div>
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                     <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                         <h3 className="text-lg font-semibold text-charcoal mb-4">Your Wallet Summary</h3>
                         {currentAccount && (
                             <div className="space-y-2 text-sm">
                                <div className="flex justify-between"><span className="text-mediumGray">Current Balance:</span><span className="font-bold text-charcoal">₹{currentAccount.walletBalance.toLocaleString('en-IN')}</span></div>
                                <div className="flex justify-between"><span className="text-mediumGray">Status:</span><span className="font-semibold text-freshGreen">{currentAccount.status}</span></div>
                             </div>
                         )}
                     </div>
                     <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <button onClick={() => setActiveLink('Account & Billing:Billing & Invoices')} className="w-full text-left p-3 bg-softCream hover:bg-palePink rounded-lg transition-colors text-sm font-semibold text-charcoal">+ Add Balance</button>
                            <button className="w-full text-left p-3 bg-softCream hover:bg-palePink rounded-lg transition-colors text-sm font-semibold text-charcoal">Withdraw Balance</button>
                            <button onClick={() => setActiveLink('Account & Billing:Billing & Invoices')} className="w-full text-left p-3 bg-softCream hover:bg-palePink rounded-lg transition-colors text-sm font-semibold text-charcoal">View Invoices</button>
                            <button className="w-full text-left p-3 bg-softCream hover:bg-palePink rounded-lg transition-colors text-sm font-semibold text-charcoal">Billing Settings</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountOverview;
