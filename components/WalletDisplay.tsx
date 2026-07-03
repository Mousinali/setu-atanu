
import React, { useState, useMemo } from 'react';
import { useAccount } from '../contexts/AccountContext';

interface WalletDisplayProps {
  setActiveLink: (link: string) => void;
}

const WalletDisplay: React.FC<WalletDisplayProps> = ({ setActiveLink }) => {
  const { currentAccount, transactions, refreshAccountData } = useAccount();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    refreshAccountData();
    setTimeout(() => setIsRefreshing(false), 700);
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  };
  
  const recentTransactions = useMemo(() => {
      if (!currentAccount) return [];
      return transactions.filter(t => t.accountId === currentAccount.id).slice(0, 3);
  }, [transactions, currentAccount]);


  if (!currentAccount) return null;

  return (
    <div className="group relative">
        <div className="flex items-center gap-2 bg-offWhite border border-softPinkBorder rounded-lg px-3 py-2 transition-colors group-hover:border-vibrantPink">
            <span className="text-sm font-semibold text-mediumGray">Balance:</span>
            <span className="text-sm font-bold text-charcoal">{formatCurrency(currentAccount.walletBalance)}</span>
            <button onClick={handleRefresh} className="text-mediumGray hover:text-vibrantPink transition-colors" aria-label="Refresh balance">
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 4l1.5 1.5A9 9 0 0120.5 10.5M20 20l-1.5-1.5A9 9 0 003.5 13.5" />
                </svg>
            </button>
        </div>
        <div className="absolute right-0 top-full mt-2 w-72 z-20 hidden group-hover:block animate-fade-in bg-offWhite border border-softPinkBorder rounded-xl shadow-elevated p-4 text-sm">
            <h4 className="font-bold text-charcoal mb-2">Recent Transactions</h4>
            {recentTransactions.length > 0 ? (
                <ul className="space-y-2">
                    {recentTransactions.map(t => (
                        <li key={t.id} className="flex justify-between items-center">
                            <span className="text-mediumGray">{t.description}</span>
                            <span className={`font-semibold ${t.type === 'credit' ? 'text-freshGreen' : 'text-softRed'}`}>
                               {t.type === 'credit' ? '+' : '-'}{formatCurrency(t.amount)}
                            </span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-center text-lightGray py-2">No recent transactions.</p>
            )}
             <button
                onClick={() => setActiveLink('Account & Billing:Billing & Invoices')}
                className="mt-4 w-full bg-vibrantPink hover:bg-darkMagenta text-offWhite font-semibold py-2 px-3 rounded-lg text-xs transition-colors"
            >
                Manage Billing
            </button>
        </div>
    </div>
  );
};

export default WalletDisplay;