
import React, { useState, useMemo } from 'react';
import { useAccount } from '../../contexts/AccountContext';
import WalletActionModal from './WalletActionModal';
import { Transaction } from '../../types';

const BillingInvoicesPage: React.FC = () => {
    const { invoices, transactions, currentAccount, rechargeWallet, accounts } = useAccount();
    const [isRechargeModalOpen, setIsRechargeModalOpen] = useState(false);
    
    // Filters
    const [filterType, setFilterType] = useState<'all' | 'credit' | 'debit'>('all');
    
    const filteredTransactions = useMemo(() => {
        let items: (Transaction & { accountName?: string })[] = transactions.map(t => {
            const account = accounts.find(a => a.id === t.accountId);
            return { ...t, accountName: account?.companyName || 'Unknown' };
        });
        if (filterType !== 'all') {
            items = items.filter(t => t.type === filterType);
        }
        return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [transactions, accounts, filterType]);


    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
    };
    
    const handleSelfRecharge = (amount: number) => {
        if (currentAccount) {
            rechargeWallet(currentAccount.id, amount);
        }
        setIsRechargeModalOpen(false);
    };

    return (
        <>
            {currentAccount && (
                <WalletActionModal 
                    isOpen={isRechargeModalOpen}
                    onClose={() => setIsRechargeModalOpen(false)}
                    account={currentAccount}
                    action="recharge"
                    onSubmit={handleSelfRecharge}
                />
            )}
            <div className="space-y-8">
                <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                         <div>
                            <h3 className="text-lg font-semibold text-charcoal">Universal Transaction History</h3>
                            <p className="text-sm text-mediumGray mt-1">View all wallet credits and debits.</p>
                        </div>
                        <div className="flex items-center gap-4">
                             <select 
                                value={filterType} 
                                onChange={(e) => setFilterType(e.target.value as any)}
                                className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink"
                            >
                                <option value="all">All Transactions</option>
                                <option value="credit">Credits</option>
                                <option value="debit">Debits</option>
                            </select>
                            <button onClick={() => setIsRechargeModalOpen(true)} className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-4 rounded-lg text-sm shadow-subtle hover:shadow-medium whitespace-nowrap">
                                + Recharge My Wallet
                            </button>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-mediumGray">
                            <thead className="text-xs text-charcoal uppercase bg-palePink">
                                <tr>
                                    <th className="px-6 py-3">Date</th>
                                    <th className="px-6 py-3">Account</th>
                                    <th className="px-6 py-3">Description</th>
                                    <th className="px-6 py-3 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTransactions.map(tx => (
                                    <tr key={tx.id} className="border-b border-veryLightPink">
                                        <td className="px-6 py-4 whitespace-nowrap">{tx.date}</td>
                                        <td className="px-6 py-4 font-medium text-charcoal">{tx.accountName}</td>
                                        <td className="px-6 py-4">{tx.description}</td>
                                        <td className={`px-6 py-4 text-right font-semibold font-mono ${tx.type === 'credit' ? 'text-freshGreen' : 'text-softRed'}`}>
                                            {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                         {filteredTransactions.length === 0 && (
                            <div className="text-center py-8 text-lightGray">
                                No transactions found for the selected filter.
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <h3 className="text-lg font-semibold text-charcoal mb-4">Invoice History</h3>
                     <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-mediumGray">
                            <thead className="text-xs text-charcoal uppercase bg-palePink">
                                <tr>
                                    <th className="px-6 py-3">Date</th>
                                    <th className="px-6 py-3">Description</th>
                                    <th className="px-6 py-3">Amount</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {invoices.map(invoice => (
                                    <tr key={invoice.id} className="border-b border-veryLightPink">
                                        <td className="px-6 py-4">{invoice.date}</td>
                                        <td className="px-6 py-4 font-medium text-charcoal">{invoice.description}</td>
                                        <td className="px-6 py-4 font-semibold text-charcoal">{formatCurrency(invoice.amount)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${invoice.status === 'Paid' ? 'bg-veryLightGreen text-freshGreen' : 'bg-veryLightAmber text-warmAmber'}`}>
                                                {invoice.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <a href="#" className="font-medium text-vibrantPink hover:underline">Download</a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BillingInvoicesPage;
