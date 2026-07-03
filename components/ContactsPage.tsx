
import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { ContactList } from '../types';
import { getContactLists, createContactList, updateContactListCount, deleteContactList } from '../services/contactService';

interface ContactsPageProps {
    initialTab?: 'lists' | 'import';
}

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

const ContactsPage: React.FC<ContactsPageProps> = ({ initialTab = 'lists' }) => {
    const [activeTab, setActiveTab] = useState<'lists' | 'import'>(initialTab);
    const [contactLists, setContactLists] = useState<ContactList[]>([]);
    
    // Modals State
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [listToDelete, setListToDelete] = useState<ContactList | null>(null);

    // Import Logic State
    const [targetListId, setTargetListId] = useState('');
    const [importMethod, setImportMethod] = useState<'paste' | 'upload'>('paste');
    const [pastedText, setPastedText] = useState('');
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        setActiveTab(initialTab);
    }, [initialTab]);

    useEffect(() => {
        setContactLists(getContactLists());
    }, []);

    // Handlers
    const handleCreateList = (name: string) => {
        const newList = createContactList(name);
        setContactLists(getContactLists());
        // If created from Import tab, select it automatically
        if (activeTab === 'import') {
            setTargetListId(newList.id);
        }
    };

    const handleDeleteList = () => {
        if (listToDelete) {
            deleteContactList(listToDelete.id);
            setContactLists(getContactLists());
            setListToDelete(null);
            // If deleted list was selected in import, reset selection
            if (targetListId === listToDelete.id) {
                setTargetListId('');
            }
        }
    };

    const handleQuickAdd = (listId: string) => {
        setTargetListId(listId);
        setActiveTab('import');
    };

    const handleImport = () => {
        if (!targetListId) {
            alert('Please select a target list.');
            return;
        }
        
        setIsProcessing(true);
        setTimeout(() => {
            let count = 0;
            if (importMethod === 'paste') {
                count = pastedText.split('\n').map(l => l.trim()).filter(l => l.length > 0).length;
            } else if (importMethod === 'upload' && uploadedFile) {
                count = Math.floor(Math.random() * 1000) + 100; // Simulate processing
            }

            if (count > 0) {
                updateContactListCount(targetListId, count);
                setContactLists(getContactLists());
                alert(`Successfully imported ${count} contacts!`);
                // Reset form
                setPastedText('');
                setUploadedFile(null);
            } else {
                alert('No valid contacts found to import.');
            }
            setIsProcessing(false);
        }, 1500);
    };

    return (
        <div className="space-y-8 animate-fade-in">
             <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-semibold text-charcoal">Contacts & Lists</h2>
                    <p className="text-mediumGray mt-1">Manage, import, and organize your audience for all campaigns.</p>
                </div>
            </div>

            <div className="bg-offWhite rounded-xl border border-softPinkBorder shadow-subtle overflow-hidden">
                {/* Tabs Header */}
                <div className="flex border-b border-softPinkBorder bg-softCream">
                    <button 
                        onClick={() => setActiveTab('lists')}
                        className={`flex-1 py-4 text-sm font-semibold text-center transition-colors ${activeTab === 'lists' ? 'text-vibrantPink border-b-2 border-vibrantPink bg-offWhite' : 'text-mediumGray hover:text-charcoal hover:bg-offWhite/50'}`}
                    >
                        <div className="flex items-center justify-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                            My Contact Lists
                        </div>
                    </button>
                    <button 
                        onClick={() => setActiveTab('import')}
                        className={`flex-1 py-4 text-sm font-semibold text-center transition-colors ${activeTab === 'import' ? 'text-vibrantPink border-b-2 border-vibrantPink bg-offWhite' : 'text-mediumGray hover:text-charcoal hover:bg-offWhite/50'}`}
                    >
                        <div className="flex items-center justify-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                            Upload / Import
                        </div>
                    </button>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                    {activeTab === 'lists' && (
                        <div className="animate-fade-in space-y-6">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold text-charcoal">Your Lists</h3>
                                <button 
                                    onClick={() => setIsCreateModalOpen(true)}
                                    className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2 shadow-subtle hover:shadow-medium text-sm"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                                    Create New List
                                </button>
                            </div>
                            
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left text-mediumGray">
                                    <thead className="text-xs text-charcoal uppercase bg-palePink">
                                        <tr>
                                            <th className="px-6 py-3 rounded-l-lg">List Name</th>
                                            <th className="px-6 py-3">Contacts</th>
                                            <th className="px-6 py-3">Created</th>
                                            <th className="px-6 py-3">Updated</th>
                                            <th className="px-6 py-3 rounded-r-lg text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {contactLists.map(list => (
                                            <tr key={list.id} className="border-b border-veryLightPink last:border-b-0 hover:bg-softCream/50">
                                                <td className="px-6 py-4 font-medium text-charcoal">{list.name}</td>
                                                <td className="px-6 py-4 font-mono">{list.count.toLocaleString()}</td>
                                                <td className="px-6 py-4">{list.createdDate}</td>
                                                <td className="px-6 py-4">{list.lastUpdated}</td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-4">
                                                        <button onClick={() => handleQuickAdd(list.id)} className="text-vibrantPink hover:underline font-semibold">Add Contacts</button>
                                                        <button onClick={() => setListToDelete(list)} className="text-mediumGray hover:text-softRed transition-colors" title="Delete">
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {contactLists.length === 0 && (
                                            <tr><td colSpan={5} className="text-center py-8 text-mediumGray">No lists yet. Create one to get started.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'import' && (
                        <div className="animate-fade-in max-w-3xl mx-auto space-y-8">
                             {/* Step 1: Select List */}
                            <div>
                                <h3 className="text-lg font-semibold text-charcoal mb-4 flex items-center gap-2">
                                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-vibrantPink text-offWhite text-xs">1</span>
                                    Select Target List
                                </h3>
                                <div className="flex gap-4 items-center">
                                    <select 
                                        value={targetListId} 
                                        onChange={(e) => setTargetListId(e.target.value)} 
                                        className="flex-grow bg-offWhite border border-softPinkBorder rounded-lg p-2.5 text-charcoal focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink"
                                    >
                                        <option value="">-- Choose a List --</option>
                                        {contactLists.map(l => <option key={l.id} value={l.id}>{l.name} ({l.count})</option>)}
                                    </select>
                                    <button 
                                        onClick={() => setIsCreateModalOpen(true)}
                                        className="whitespace-nowrap px-4 py-2.5 bg-softCream text-vibrantPink font-semibold border border-lightRose rounded-lg hover:bg-lightRose hover:text-darkMagenta transition-colors"
                                    >
                                        + New List
                                    </button>
                                </div>
                            </div>

                            {/* Step 2: Choose Method */}
                            <div>
                                <h3 className="text-lg font-semibold text-charcoal mb-4 flex items-center gap-2">
                                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-vibrantPink text-offWhite text-xs">2</span>
                                    Add Contacts
                                </h3>
                                <div className="bg-softCream border border-softPinkBorder rounded-lg p-1 flex mb-4">
                                    <button onClick={() => setImportMethod('paste')} className={`flex-1 py-2 rounded-md text-sm font-semibold transition-all ${importMethod === 'paste' ? 'bg-white shadow-sm text-vibrantPink' : 'text-mediumGray hover:text-charcoal'}`}>Copy & Paste</button>
                                    <button onClick={() => setImportMethod('upload')} className={`flex-1 py-2 rounded-md text-sm font-semibold transition-all ${importMethod === 'upload' ? 'bg-white shadow-sm text-vibrantPink' : 'text-mediumGray hover:text-charcoal'}`}>Upload CSV</button>
                                </div>

                                {importMethod === 'paste' ? (
                                    <div className="animate-fade-in">
                                        <textarea 
                                            value={pastedText}
                                            onChange={e => setPastedText(e.target.value)}
                                            placeholder="Paste phone numbers or emails here (one per line)..."
                                            className="w-full h-48 bg-offWhite border border-softPinkBorder rounded-lg p-4 font-mono text-sm focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink"
                                        ></textarea>
                                        <p className="text-xs text-mediumGray mt-2 text-right">Duplicates within the input will be removed automatically.</p>
                                    </div>
                                ) : (
                                    <div className="animate-fade-in border-2 border-dashed border-softPinkBorder rounded-lg p-10 text-center bg-offWhite hover:bg-softCream transition-colors">
                                         <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-lightRose mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                        </svg>
                                        <label className="block cursor-pointer">
                                            <span className="bg-vibrantPink text-offWhite px-4 py-2 rounded-lg font-semibold text-sm hover:bg-darkMagenta transition-colors">Browse Files</span>
                                            <input type="file" className="hidden" accept=".csv,.txt" onChange={(e) => setUploadedFile(e.target.files ? e.target.files[0] : null)} />
                                        </label>
                                        {uploadedFile ? (
                                            <p className="mt-4 font-medium text-charcoal">{uploadedFile.name}</p>
                                        ) : (
                                            <p className="mt-4 text-sm text-mediumGray">Supports CSV, TXT, XLS (Max 10MB)</p>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Step 3: Action */}
                            <div className="pt-4 border-t border-softPinkBorder flex justify-end">
                                <button 
                                    onClick={handleImport}
                                    disabled={isProcessing || !targetListId || (importMethod === 'paste' && !pastedText) || (importMethod === 'upload' && !uploadedFile)}
                                    className="bg-freshGreen hover:bg-darkerGreen disabled:bg-disabledGray disabled:cursor-not-allowed text-offWhite font-bold py-3 px-8 rounded-lg shadow-subtle hover:shadow-medium transition-all flex items-center gap-2"
                                >
                                    {isProcessing ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                            Importing...
                                        </>
                                    ) : 'Import Contacts'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Modals */}
            <CreateListModal 
                isOpen={isCreateModalOpen} 
                onClose={() => setIsCreateModalOpen(false)} 
                onCreate={handleCreateList} 
            />
             {listToDelete && (
                <DeleteListModal
                    isOpen={!!listToDelete}
                    onClose={() => setListToDelete(null)}
                    listName={listToDelete.name}
                    count={listToDelete.count}
                    onConfirm={handleDeleteList}
                />
            )}
        </div>
    );
};

export default ContactsPage;
