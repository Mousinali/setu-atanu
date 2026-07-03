
import React from 'react';
import { SenderId, DltEntity } from '../types';

interface HeaderManagementProps {
    senderIds: SenderId[];
    dltEntities: DltEntity[];
    onRegisterId: () => void;
}

const StatusBadge: React.FC<{ status: 'Approved' | 'Pending' | 'Rejected' }> = ({ status }) => {
    const baseClasses = "px-2.5 py-1 text-xs font-semibold rounded-full border";
    const statusClasses: Record<string, string> = {
        Approved: "bg-veryLightGreen text-freshGreen border-freshGreen/50",
        Pending: "bg-veryLightAmber text-warmAmber border-warmAmber/50",
        Rejected: "bg-veryLightRed text-softRed border-softRed/50",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
}

const HeaderManagement: React.FC<HeaderManagementProps> = ({ senderIds, dltEntities, onRegisterId }) => {
    
    const getEntityName = (entityId: string) => {
        return dltEntities.find(e => e.id === entityId)?.entityName || 'N/A';
    }

    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder animate-fade-in shadow-subtle">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-charcoal">Sender ID (Header) Management</h3>
                    <p className="text-sm text-mediumGray mt-1">Register and manage your DLT-approved sender IDs.</p>
                </div>
                <button 
                    onClick={onRegisterId}
                    className="text-sm font-semibold bg-offWhite text-vibrantPink py-2 px-4 rounded-lg transition-all duration-300 whitespace-nowrap border border-lightRose hover:bg-lightRose hover:text-darkMagenta hover:border-vibrantPink"
                >
                    + Register New ID
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-mediumGray">
                    <thead className="text-xs text-charcoal uppercase bg-palePink">
                        <tr>
                            <th scope="col" className="px-6 py-3 rounded-l-lg">Sender ID</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Linked DLT Entity</th>
                            <th scope="col" className="px-6 py-3">Header Type</th>
                            <th scope="col" className="px-6 py-3">Registration Date</th>
                            <th scope="col" className="px-6 py-3 rounded-r-lg text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {senderIds.map((item) => (
                            <tr key={item.id} className="bg-offWhite border-b border-veryLightPink last:border-b-0">
                                <th scope="row" className="px-6 py-4 font-mono font-bold text-charcoal whitespace-nowrap">{item.id}</th>
                                <td className="px-6 py-4"><StatusBadge status={item.status} /></td>
                                <td className="px-6 py-4">{getEntityName(item.dltEntityId)}</td>
                                <td className="px-6 py-4">{item.headerType}</td>
                                <td className="px-6 py-4">{item.registrationDate}</td>
                                <td className="px-6 py-4 text-right">
                                    <a href="#" className="font-medium text-vibrantPink hover:underline">Edit</a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {senderIds.length === 0 && (
                    <div className="text-center py-8 text-lightGray">
                        No Sender IDs registered yet. Click 'Register New ID' to begin.
                    </div>
                )}
            </div>
        </div>
    );
};

export default HeaderManagement;
