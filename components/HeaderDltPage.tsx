
import React, { useState } from 'react';
import Modal from './Modal';
import { DltEntity, SenderId } from '../types';
import DltEntityManagement from './DltEntityManagement';
import HeaderManagement from './HeaderManagement';
import AddDltEntityForm from './AddDltEntityForm';
import RegisterSenderIdForm from './RegisterSenderIdForm';

// Mock data
const initialDltEntities: DltEntity[] = [
    { id: '1', entityName: 'Setu Innovations Pvt Ltd', entityId: '1101XXXXXXXXXX123', provider: 'Jio TrueConnect', status: 'Approved', registrationDate: '2023-05-10' },
    { id: '2', entityName: 'Setu Innovations Pvt Ltd', entityId: '1201XXXXXXXXXX456', provider: 'Airtel DLT', status: 'Approved', registrationDate: '2023-06-15' },
    { id: '3', entityName: 'Retail Solutions Inc.', entityId: '1701XXXXXXXXXX789', provider: 'VI DLT', status: 'Pending', registrationDate: '2023-11-05' },
];

const initialSenderIds: SenderId[] = [
  { id: 'SETUIN', status: 'Approved', registrationDate: '2023-10-26', dltEntityId: '1', headerType: 'Promotional' },
  { id: 'ALERTS', status: 'Approved', registrationDate: '2023-09-15', dltEntityId: '1', headerType: 'Transactional' },
  { id: 'OFFERS', status: 'Pending', registrationDate: '2023-11-01', dltEntityId: '2', headerType: 'Promotional' },
  { id: 'NOTIFY', status: 'Rejected', registrationDate: '2023-10-29', dltEntityId: '2', headerType: 'Service Implicit' },
];

const TABS = ['Primary DLT Entity Registration', 'Add Header (Sender ID)'];

const HeaderDltPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState(TABS[0]);
    const [isAddingEntity, setIsAddingEntity] = useState(false);
    const [isRegisteringId, setIsRegisteringId] = useState(false);
    const [dltEntities, setDltEntities] = useState(initialDltEntities);
    const [senderIds, setSenderIds] = useState(initialSenderIds);

    const handleAddEntity = (formData: Omit<DltEntity, 'id' | 'status' | 'registrationDate'>) => {
        const newEntity: DltEntity = {
            id: (dltEntities.length + 1).toString(),
            entityName: formData.entityName,
            entityId: formData.entityId,
            provider: formData.provider,
            status: 'Pending',
            registrationDate: new Date().toISOString().split('T')[0],
        };
        setDltEntities(prev => [newEntity, ...prev]);
        setIsAddingEntity(false);
    };

    const handleRegisterId = (formData: { id: string; dltEntityId: string; headerType: string }) => {
        const newSender: SenderId = {
            id: formData.id,
            dltEntityId: formData.dltEntityId,
            headerType: formData.headerType,
            status: 'Pending',
            registrationDate: new Date().toISOString().split('T')[0]
        };
        setSenderIds(prev => [newSender, ...prev]);
        setIsRegisteringId(false);
    };
    
    const approvedEntities = dltEntities.filter(e => e.status === 'Approved');

    return (
        <>
            <Modal isOpen={isAddingEntity} onClose={() => setIsAddingEntity(false)} title="Register New Primary DLT Entity">
                <AddDltEntityForm onSubmit={handleAddEntity} onCancel={() => setIsAddingEntity(false)} />
            </Modal>
             <Modal 
                isOpen={isRegisteringId} 
                onClose={() => setIsRegisteringId(false)}
                title="Register New Sender ID (Header)"
            >
                <RegisterSenderIdForm 
                    dltEntities={approvedEntities}
                    onSubmit={handleRegisterId} 
                    onCancel={() => setIsRegisteringId(false)} 
                />
            </Modal>

            <div className="space-y-8">
                <div>
                    <h2 className="text-2xl font-semibold text-charcoal">Header & DLT Management</h2>
                    <p className="text-mediumGray mt-1">Manage DLT entities and headers to ensure TRAI compliance.</p>
                </div>
                
                <div>
                    <nav className="flex space-x-2 border-b border-softPinkBorder" aria-label="Tabs">
                        {TABS.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`${
                                    activeTab === tab
                                        ? 'bg-vibrantPink text-offWhite'
                                        : 'text-mediumGray hover:bg-lightRose hover:text-darkMagenta'
                                } -mb-px py-3 px-4 font-medium text-sm rounded-t-lg transition-colors focus:outline-none focus:ring-2 focus:ring-vibrantPink focus:ring-offset-2`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>

                {activeTab === TABS[0] && (
                    <DltEntityManagement entities={dltEntities} onAddEntity={() => setIsAddingEntity(true)} />
                )}

                {activeTab === TABS[1] && (
                   <HeaderManagement senderIds={senderIds} dltEntities={dltEntities} onRegisterId={() => setIsRegisteringId(true)} />
                )}
            </div>
        </>
    );
};

export default HeaderDltPage;