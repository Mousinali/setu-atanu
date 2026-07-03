
import React from 'react';
import { DltEntity, DltEntityStatus } from '../types';

interface DltEntityManagementProps {
    entities: DltEntity[];
    onAddEntity: () => void;
}

const StatusBadge: React.FC<{ status: DltEntityStatus }> = ({ status }) => {
    const baseClasses = "px-2.5 py-1 text-xs font-semibold rounded-full border";
    const statusClasses: Record<DltEntityStatus, string> = {
        Approved: "bg-veryLightGreen text-freshGreen border-freshGreen/50",
        Pending: "bg-veryLightAmber text-warmAmber border-warmAmber/50",
        Rejected: "bg-veryLightRed text-softRed border-softRed/50",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};

const DltEntityManagement: React.FC<DltEntityManagementProps> = ({ entities, onAddEntity }) => {
    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder animate-fade-in shadow-subtle">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-charcoal">Primary DLT Entity Management</h3>
                    <p className="text-sm text-mediumGray mt-1">Manage your organization's registration with telecom operators.</p>
                </div>
                <button 
                    onClick={onAddEntity}
                    className="text-sm font-semibold bg-offWhite text-vibrantPink py-2 px-4 rounded-lg transition-all duration-300 whitespace-nowrap border border-lightRose hover:bg-lightRose hover:text-darkMagenta hover:border-vibrantPink"
                >
                    + Register New Entity
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-mediumGray">
                    <thead className="text-xs text-charcoal uppercase bg-palePink">
                        <tr>
                            <th scope="col" className="px-6 py-3 rounded-l-lg">Entity Name</th>
                            <th scope="col" className="px-6 py-3">Primary Entity ID</th>
                            <th scope="col" className="px-6 py-3">Provider</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Registration Date</th>
                            <th scope="col" className="px-6 py-3 rounded-r-lg text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {entities.map((entity) => (
                            <tr key={entity.id} className="bg-offWhite border-b border-veryLightPink last:border-b-0">
                                <th scope="row" className="px-6 py-4 font-medium text-charcoal whitespace-nowrap">{entity.entityName}</th>
                                <td className="px-6 py-4 font-mono">{entity.entityId}</td>
                                <td className="px-6 py-4">{entity.provider}</td>
                                <td className="px-6 py-4"><StatusBadge status={entity.status} /></td>
                                <td className="px-6 py-4">{entity.registrationDate}</td>
                                <td className="px-6 py-4 text-right">
                                    <a href="#" className="font-medium text-vibrantPink hover:underline">View Details</a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {entities.length === 0 && (
                    <div className="text-center py-8 text-lightGray">
                        No DLT entities registered yet. Click 'Register New Entity' to begin.
                    </div>
                )}
            </div>
        </div>
    );
};

export default DltEntityManagement;
