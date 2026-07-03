
import React from 'react';
import { useAccount } from '../../contexts/AccountContext';

const AccountAuditTrailPage: React.FC = () => {
    const { auditLogs } = useAccount();

    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
            <h3 className="text-lg font-semibold text-charcoal mb-4">Account Audit Trail</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-mediumGray">
                    <thead className="text-xs text-charcoal uppercase bg-palePink">
                        <tr>
                            <th className="px-6 py-3">Timestamp</th>
                            <th className="px-6 py-3">Account</th>
                            <th className="px-6 py-3">User</th>
                            <th className="px-6 py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {auditLogs.map(log => (
                            <tr key={log.id} className="border-b border-veryLightPink">
                                <td className="px-6 py-4 whitespace-nowrap">{log.timestamp}</td>
                                <td className="px-6 py-4 font-medium text-charcoal">{log.accountName}</td>
                                <td className="px-6 py-4">{log.userName}</td>
                                <td className="px-6 py-4 text-charcoal">{log.action}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AccountAuditTrailPage;
