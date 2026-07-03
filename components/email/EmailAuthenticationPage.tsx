
import React, { useState } from 'react';
import Modal from '../Modal';

interface Domain {
    id: string;
    name: string;
    status: 'Verified' | 'Pending' | 'Failed';
    dkim: boolean;
    spf: boolean;
}

const initialDomains: Domain[] = [
    { id: '1', name: 'example.com', status: 'Verified', dkim: true, spf: true },
    { id: '2', name: 'marketing.example.com', status: 'Pending', dkim: false, spf: true },
];

const EmailAuthenticationPage: React.FC = () => {
    const [domains, setDomains] = useState<Domain[]>(initialDomains);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newDomainName, setNewDomainName] = useState('');
    const [editingDomain, setEditingDomain] = useState<Domain | null>(null);
    const [viewingDns, setViewingDns] = useState<Domain | null>(null);

    const handleSaveDomain = (e: React.FormEvent) => {
        e.preventDefault();
        if (newDomainName) {
            if (editingDomain) {
                // Edit mode
                setDomains(domains.map(d => d.id === editingDomain.id ? { ...d, name: newDomainName } : d));
                setEditingDomain(null);
            } else {
                // Add mode
                const newDomain: Domain = {
                    id: Date.now().toString(),
                    name: newDomainName,
                    status: 'Pending',
                    dkim: false,
                    spf: false
                };
                setDomains([...domains, newDomain]);
                setViewingDns(newDomain); // Show DNS records immediately for new domains
            }
            setNewDomainName('');
            setIsModalOpen(false);
        }
    };

    const openAddModal = () => {
        setEditingDomain(null);
        setNewDomainName('');
        setIsModalOpen(true);
    };

    const openEditModal = (domain: Domain) => {
        setEditingDomain(domain);
        setNewDomainName(domain.name);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingDomain(null);
        setNewDomainName('');
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-lg font-semibold text-charcoal">Email Authentication (DKIM/SPF)</h3>
                        <p className="text-sm text-mediumGray mt-1">Verify your domains to improve email deliverability and sender reputation.</p>
                    </div>
                    <button 
                        onClick={openAddModal}
                        className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2.5 px-5 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-subtle hover:shadow-medium"
                    >
                        + Add Domain
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-mediumGray">
                        <thead className="text-xs text-charcoal uppercase bg-palePink">
                            <tr>
                                <th className="px-6 py-3 rounded-l-lg">Domain</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">DKIM</th>
                                <th className="px-6 py-3">SPF</th>
                                <th className="px-6 py-3 rounded-r-lg text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {domains.map((domain) => (
                                <tr key={domain.id} className="bg-offWhite border-b border-veryLightPink last:border-b-0 hover:bg-softCream transition-colors">
                                    <td className="px-6 py-4 font-medium text-charcoal">{domain.name}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                            domain.status === 'Verified' ? 'bg-veryLightGreen text-freshGreen' :
                                            domain.status === 'Pending' ? 'bg-veryLightAmber text-warmAmber' :
                                            'bg-veryLightRed text-softRed'
                                        }`}>
                                            {domain.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {domain.dkim ? <span className="text-freshGreen">✓ Verified</span> : <span className="text-warmAmber">Pending</span>}
                                    </td>
                                    <td className="px-6 py-4">
                                        {domain.spf ? <span className="text-freshGreen">✓ Verified</span> : <span className="text-warmAmber">Pending</span>}
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-3">
                                        <button onClick={() => openEditModal(domain)} className="text-mediumGray hover:text-charcoal font-medium">Edit</button>
                                        <button onClick={() => setViewingDns(domain)} className="text-vibrantPink hover:underline font-medium">DNS Settings</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Domain Modal */}
            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingDomain ? "Edit Domain" : "Add Sending Domain"}>
                <form onSubmit={handleSaveDomain} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">Domain Name</label>
                        <input 
                            type="text" 
                            placeholder="e.g., mail.yourcompany.com" 
                            value={newDomainName} 
                            onChange={(e) => setNewDomainName(e.target.value)} 
                            className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 outline-none"
                            autoFocus
                        />
                    </div>
                    <div className="flex justify-end gap-3">
                        <button type="button" onClick={closeModal} className="px-4 py-2 text-mediumGray hover:text-charcoal font-medium">Cancel</button>
                        <button type="submit" disabled={!newDomainName} className="bg-vibrantPink text-offWhite px-6 py-2 rounded-lg font-bold hover:bg-darkMagenta disabled:opacity-50">
                            {editingDomain ? "Save Changes" : "Add Domain"}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* DNS Settings Modal */}
            <Modal isOpen={!!viewingDns} onClose={() => setViewingDns(null)} title={`DNS Records for ${viewingDns?.name}`}>
                <div className="space-y-6">
                    <p className="text-sm text-mediumGray">Add the following records to your domain's DNS settings (e.g., GoDaddy, Cloudflare, AWS Route53) to verify ownership and authorize email sending.</p>
                    
                    <div className="space-y-4">
                        <div className="bg-softCream p-4 rounded-lg border border-softPinkBorder">
                            <h4 className="text-sm font-bold text-charcoal mb-2">DKIM Record (TXT)</h4>
                            <div className="grid grid-cols-1 gap-2 text-xs font-mono bg-white p-3 rounded border border-gray-200">
                                <div><span className="text-mediumGray select-none">Host/Name:</span> <br/>setu._domainkey</div>
                                <div className="break-all"><span className="text-mediumGray select-none">Value:</span> <br/>v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC...</div>
                            </div>
                        </div>

                        <div className="bg-softCream p-4 rounded-lg border border-softPinkBorder">
                            <h4 className="text-sm font-bold text-charcoal mb-2">SPF Record (TXT)</h4>
                            <div className="grid grid-cols-1 gap-2 text-xs font-mono bg-white p-3 rounded border border-gray-200">
                                <div><span className="text-mediumGray select-none">Host/Name:</span> <br/>@</div>
                                <div className="break-all"><span className="text-mediumGray select-none">Value:</span> <br/>v=spf1 include:spf.setu.io ~all</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end pt-2">
                        <button onClick={() => setViewingDns(null)} className="bg-vibrantPink text-offWhite px-6 py-2 rounded-lg font-bold hover:bg-darkMagenta">Done</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default EmailAuthenticationPage;
    