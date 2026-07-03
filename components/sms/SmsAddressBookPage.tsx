
import React, { useState, useEffect } from 'react';
import Modal from '../Modal';
import { ContactList } from '../../types';
import { getContactLists, createContactList, updateContactListCount, deleteContactList } from '../../services/contactService';

interface CreateListModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (name: string) => void;
}

const CreateListModal: React.FC<CreateListModalProps> = ({ isOpen, onClose, onCreate }) => {
    const [listName, setListName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (listName.trim()) {
            onCreate(listName.trim());
            setListName('');
            onClose();
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Contact List">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="listName" className="block text-sm font-medium text-charcoal mb-2">List Name</label>
                    <input 
                        type="text" 
                        id="listName" 
                        value={listName} 
                        onChange={(e) => setListName(e.target.value)} 
                        placeholder="e.g., Newsletter Subscribers 2025" 
                        className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus"
                        autoFocus
                        required
                    />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-mediumGray hover:text-charcoal transition-colors">Cancel</button>
                    <button 
                        type="submit" 
                        disabled={!listName.trim()}
                        className="px-6 py-2 bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold rounded-lg shadow-subtle hover:shadow-medium disabled:bg-disabledGray disabled:cursor-not-allowed transition-all"
                    >
                        Create List
                    </button>
                </div>
            </form>
        </Modal>
    );
};

interface AddContactsModalProps {
    isOpen: boolean;
    onClose: () => void;
    listName: string;
    onAdd: (count: number) => void;
}

const AddContactsModal: React.FC<AddContactsModalProps> = ({ isOpen, onClose, listName, onAdd }) => {
    const [activeTab, setActiveTab] = useState<'paste' | 'upload'>('paste');
    const [pastedText, setPastedText] = useState('');
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleProcess = () => {
        setIsProcessing(true);
        // Simulate processing time
        setTimeout(() => {
            let count = 0;
            if (activeTab === 'paste') {
                count = pastedText.split('\n').map(l => l.trim()).filter(l => l.length > 0).length;
            } else if (activeTab === 'upload' && uploadedFile) {
                // Simulate CSV parsing count
                count = Math.floor(Math.random() * 500) + 50; 
            }
            
            if (count > 0) {
                onAdd(count);
                onClose();
                setPastedText('');
                setUploadedFile(null);
            }
            setIsProcessing(false);
        }, 1000);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Add Contacts to "${listName}"`}>
            <div className="space-y-4">
                <div className="border-b border-softPinkBorder flex space-x-4">
                    <button 
                        className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'paste' ? 'border-vibrantPink text-vibrantPink' : 'border-transparent text-mediumGray hover:text-charcoal'}`}
                        onClick={() => setActiveTab('paste')}
                    >
                        Copy & Paste
                    </button>
                    <button 
                        className={`pb-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'upload' ? 'border-vibrantPink text-vibrantPink' : 'border-transparent text-mediumGray hover:text-charcoal'}`}
                        onClick={() => setActiveTab('upload')}
                    >
                        Upload CSV
                    </button>
                </div>

                {activeTab === 'paste' ? (
                    <div className="space-y-2 animate-fade-in">
                        <label className="block text-sm font-medium text-charcoal">Paste Contacts</label>
                        <textarea 
                            className="w-full h-40 bg-offWhite border border-softPinkBorder rounded-lg p-3 text-sm font-mono focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink"
                            placeholder="919876543210&#10;user@example.com&#10;+12125551234"
                            value={pastedText}
                            onChange={(e) => setPastedText(e.target.value)}
                        ></textarea>
                        <p className="text-xs text-mediumGray">Enter one phone number or email per line. Duplicates will be automatically removed.</p>
                    </div>
                ) : (
                    <div className="space-y-4 animate-fade-in">
                        <label className="block text-sm font-medium text-charcoal">Upload Contact File</label>
                        <div className="border-2 border-dashed border-softPinkBorder rounded-lg p-8 text-center bg-softCream hover:bg-palePink/50 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-10 w-10 text-lightRose mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            <p className="text-sm text-mediumGray mb-1">Drag & drop CSV or TXT file here</p>
                            <p className="text-xs text-lightGray">or</p>
                            <label className="mt-2 inline-block px-4 py-2 bg-offWhite border border-softPinkBorder rounded-lg text-vibrantPink text-sm font-semibold cursor-pointer hover:bg-white transition-colors">
                                Browse Files
                                <input type="file" className="hidden" accept=".csv,.txt" onChange={(e) => setUploadedFile(e.target.files ? e.target.files[0] : null)} />
                            </label>
                            {uploadedFile && <p className="mt-3 text-sm font-medium text-charcoal">Selected: {uploadedFile.name}</p>}
                        </div>
                        <p className="text-xs text-mediumGray">Supported formats: CSV, TXT, XLS. Max file size: 10MB.</p>
                    </div>
                )}

                <div className="flex justify-end gap-3 pt-2">
                    <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-mediumGray hover:text-charcoal transition-colors">Cancel</button>
                    <button 
                        onClick={handleProcess} 
                        disabled={isProcessing || (activeTab === 'paste' && !pastedText.trim()) || (activeTab === 'upload' && !uploadedFile)}
                        className="px-6 py-2 bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold rounded-lg shadow-subtle hover:shadow-medium disabled:bg-disabledGray disabled:cursor-not-allowed transition-all"
                    >
                        {isProcessing ? 'Processing...' : activeTab === 'paste' ? 'Add Contacts' : 'Upload & Process'}
                    </button>
                </div>
            </div>
        </Modal>
    );
};

interface DeleteListModalProps {
    isOpen: boolean;
    onClose: () => void;
    listName: string;
    count: number;
    onConfirm: () => void;
}

const DeleteListModal: React.FC<DeleteListModalProps> = ({ isOpen, onClose, listName, count, onConfirm }) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Delete Contact List">
             <div className="space-y-6">
                <div className="bg-veryLightRed/50 p-4 rounded-lg border border-softRed/30 flex items-start gap-3">
                    <div className="text-softRed mt-0.5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                    </div>
                    <div className="text-sm text-charcoal">
                        <p className="font-bold mb-1">Warning: Permanent Action</p>
                        <p>Are you sure you want to delete <span className="font-bold">"{listName}"</span>?</p>
                        <p className="mt-1">It contains <span className="font-semibold">{count.toLocaleString()} contacts</span>. This action cannot be undone.</p>
                    </div>
                </div>

                <div className="flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-mediumGray hover:text-charcoal transition-colors">Cancel</button>
                    <button 
                        onClick={onConfirm} 
                        className="px-6 py-2 bg-softRed hover:bg-darkerRed text-white font-bold rounded-lg shadow-subtle hover:shadow-medium transition-all flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                        Delete List
                    </button>
                </div>
            </div>
        </Modal>
    );
}

const AddressBookPage: React.FC = () => {
    const [contactLists, setContactLists] = useState<ContactList[]>([]);
    const [selectedListId, setSelectedListId] = useState<string | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [listToDelete, setListToDelete] = useState<ContactList | null>(null);

    useEffect(() => {
        setContactLists(getContactLists());
    }, []);

    const openAddContacts = (id: string) => {
        setSelectedListId(id);
        setIsAddModalOpen(true);
    };

    const handleCreateList = (name: string) => {
        createContactList(name);
        setContactLists(getContactLists()); // Refresh list
    };

    const handleAddContacts = (count: number) => {
        if (selectedListId) {
            updateContactListCount(selectedListId, count);
            setContactLists(getContactLists()); // Refresh list
            alert(`Successfully added ${count} contacts!`);
        }
    };
    
    const confirmDeleteList = (list: ContactList) => {
        setListToDelete(list);
    };

    const handleExecuteDelete = () => {
        if (listToDelete) {
            deleteContactList(listToDelete.id);
            setContactLists(getContactLists()); // Refresh list
            setListToDelete(null);
        }
    };

    const selectedList = contactLists.find(l => l.id === selectedListId);

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-semibold text-charcoal">Unified Address Book</h2>
                    <p className="text-mediumGray mt-1">Centralized contact management for SMS, Email, WhatsApp, and RCS.</p>
                </div>
                <button 
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2.5 px-5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-subtle hover:shadow-medium"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                    Create New List
                </button>
            </div>

            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-mediumGray">
                        <thead className="text-xs text-charcoal uppercase bg-palePink">
                            <tr>
                                <th className="px-6 py-3 rounded-l-lg">List Name</th>
                                <th className="px-6 py-3">Total Contacts</th>
                                <th className="px-6 py-3">Created Date</th>
                                <th className="px-6 py-3">Last Updated</th>
                                <th className="px-6 py-3 rounded-r-lg text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {contactLists.map(list => (
                                <tr key={list.id} className="border-b border-veryLightPink last:border-b-0 hover:bg-softCream/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-charcoal">{list.name}</td>
                                    <td className="px-6 py-4 font-mono">{list.count.toLocaleString()}</td>
                                    <td className="px-6 py-4">{list.createdDate}</td>
                                    <td className="px-6 py-4">{list.lastUpdated}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-4">
                                            <button 
                                                onClick={() => openAddContacts(list.id)}
                                                className="text-sm font-semibold text-vibrantPink hover:text-darkMagenta hover:underline"
                                            >
                                                Add Contacts
                                            </button>
                                            <button 
                                                onClick={() => confirmDeleteList(list)}
                                                className="flex items-center gap-1 text-sm font-medium text-mediumGray hover:text-softRed transition-colors px-2 py-1 rounded hover:bg-veryLightRed/30" 
                                                title="Delete List"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                             {contactLists.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-mediumGray">No contact lists found. Create one to get started.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <CreateListModal 
                isOpen={isCreateModalOpen} 
                onClose={() => setIsCreateModalOpen(false)} 
                onCreate={handleCreateList} 
            />

            {selectedList && (
                <AddContactsModal 
                    isOpen={isAddModalOpen} 
                    onClose={() => setIsAddModalOpen(false)} 
                    listName={selectedList.name}
                    onAdd={handleAddContacts}
                />
            )}

            {listToDelete && (
                <DeleteListModal
                    isOpen={!!listToDelete}
                    onClose={() => setListToDelete(null)}
                    listName={listToDelete.name}
                    count={listToDelete.count}
                    onConfirm={handleExecuteDelete}
                />
            )}
        </div>
    );
};

export default AddressBookPage;
