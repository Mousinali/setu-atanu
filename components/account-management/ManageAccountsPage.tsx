
import React, { useState, useMemo } from 'react';
import { useAccount } from '../../contexts/AccountContext';
import { Account, Role } from '../../types';
import AccountActions from './AccountActions';

const StatusBadge: React.FC<{ status: Account['status'] }> = ({ status }) => {
    const statusClasses = {
        Active: "bg-veryLightGreen text-freshGreen",
        Suspended: "bg-veryLightRed text-softRed",
        Alert: "bg-veryLightAmber text-warmAmber",
    };
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusClasses[status]}`}>{status}</span>;
}

const ManageAccountsPage: React.FC = () => {
    const { accounts } = useAccount();
    const [filterType, setFilterType] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredAccounts = useMemo(() => {
        return accounts
            .filter(a => a.role !== Role.SuperAdmin)
            .filter(a => filterType === 'All' || a.role === filterType)
            .filter(a => filterStatus === 'All' || a.status === filterStatus)
            .filter(a => a.companyName.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [accounts, filterType, filterStatus, searchTerm]);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };

    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
            <h3 className="text-lg font-semibold text-charcoal mb-4">Manage Accounts & Commercial Settings</h3>
            
            <div className="flex flex-wrap gap-4 mb-4 items-center">
                <select onChange={e => setFilterType(e.target.value)} className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm">
                    <option value="All">All Account Types</option>
                    <option value={Role.Reseller}>Reseller</option>
                    <option value={Role.ChildAccount}>Child Account</option>
                </select>
                <select onChange={e => setFilterStatus(e.target.value)} className="bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm">
                    <option value="All">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Alert">Alert</option>
                    <option value="Suspended">Suspended</option>
                </select>
                <input 
                    type="text" 
                    placeholder="Search by company name..." 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="flex-grow bg-offWhite border border-softPinkBorder rounded-lg p-2 text-sm"
                />
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-mediumGray">
                    <thead className="text-xs text-charcoal uppercase bg-palePink">
                        <tr>
                            <th className="px-6 py-3">Account Name</th>
                            <th className="px-6 py-3">Type</th>
                            <th className="px-6 py-3">Wallet</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAccounts.map(account => (
                            <tr key={account.id} className="bg-offWhite border-b border-veryLightPink">
                                <td className="px-6 py-4 font-semibold text-charcoal">{account.companyName}</td>
                                <td className="px-6 py-4">{account.role}</td>
                                <td className="px-6 py-4 font-mono">{formatCurrency(account.walletBalance)}</td>
                                <td className="px-6 py-4"><StatusBadge status={account.status} /></td>
                                <td className="px-6 py-4 text-right">
                                    <AccountActions account={account} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {filteredAccounts.length === 0 && (
                    <div className="text-center py-8 text-lightGray">
                        No accounts match the current filters.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageAccountsPage;
