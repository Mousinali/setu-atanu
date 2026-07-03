
import React from 'react';
import { Account, Role } from '../types';

interface AccountNodeProps {
  account: Account;
  level: number;
}

const RoleBadge: React.FC<{ role: Role }> = ({ role }) => {
    const roleColors: Record<Role, string> = {
        [Role.SuperAdmin]: 'bg-vibrantPink text-offWhite',
        [Role.Reseller]: 'bg-orchidPurple/20 text-orchidPurple',
        [Role.ChildAccount]: 'bg-brightBlue/20 text-brightBlue',
        [Role.Agent]: 'bg-mintGreen/20 text-mintGreen',
    }
    return <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${roleColors[role]}`}>{role}</span>;
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
};


const AccountNode: React.FC<AccountNodeProps> = ({ account, level }) => {
  return (
    <div style={{ marginLeft: `${level * 20}px` }}>
        <div className="flex items-center justify-between bg-palePink/50 p-3 rounded-lg border border-softPinkBorder hover:bg-palePink transition-colors">
            <div className="flex items-center gap-3">
                 {account.children && account.children.length > 0 && <span className="text-lightGray">└─</span>}
                <div className="flex-shrink-0">
                    <img src={`https://i.pravatar.cc/32?u=${account.id}`} alt="Avatar" className="w-8 h-8 rounded-full border-2 border-softPinkBorder" />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
                    <p className="font-semibold text-charcoal">{account.name}</p>
                    <RoleBadge role={account.role} />
                </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
                <div className="text-right">
                    <p className="text-xs text-mediumGray">Wallet</p>
                    <p className="font-semibold text-charcoal">{formatCurrency(account.walletBalance)}</p>
                </div>
                <div className="flex gap-2">
                    <button className="p-1.5 text-mediumGray hover:text-vibrantPink hover:bg-offWhite rounded-md transition-colors" title="Edit Account">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>
                    </button>
                    <button className="p-1.5 text-mediumGray hover:text-vibrantPink hover:bg-offWhite rounded-md transition-colors" title="View Details">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                    </button>
                </div>
            </div>
        </div>
        {account.children && account.children.length > 0 && (
            <div className="mt-2 pl-4 border-l-2 border-dashed border-lightRose">
                {account.children.map(child => (
                    <div key={child.id} className="pt-2">
                        <AccountNode account={child} level={level + 1} />
                    </div>
                ))}
            </div>
        )}
    </div>
  );
};

export default AccountNode;
