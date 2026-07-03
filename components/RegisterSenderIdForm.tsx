
import React, { useState } from 'react';
import { DltEntity } from '../types';

interface RegisterSenderIdFormProps {
    dltEntities: DltEntity[];
    onSubmit: (data: { id: string; dltEntityId: string; headerType: string }) => void;
    onCancel: () => void;
}

const RegisterSenderIdForm: React.FC<RegisterSenderIdFormProps> = ({ dltEntities, onSubmit, onCancel }) => {
    const [senderId, setSenderId] = useState('');
    const [headerType, setHeaderType] = useState('Promotional');
    const [dltEntityId, setDltEntityId] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (senderId.length !== 6) {
            setError('Sender ID must be exactly 6 characters.');
            return;
        }
        if (!/^[A-Z0-9]+$/.test(senderId)) {
            setError('Sender ID must be uppercase letters and numbers only.');
            return;
        }
        if (!dltEntityId) {
            setError('Please select a Primary DLT Entity.');
            return;
        }
        onSubmit({ id: senderId, dltEntityId, headerType });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.toUpperCase();
        if (value.length <= 6 && /^[A-Z0-9]*$/.test(value)) {
            setSenderId(value);
            if (error) setError('');
        }
    };

    const isError = (field: string) => error.toLowerCase().includes(field);

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="dltEntityId" className="block text-sm font-medium text-charcoal mb-2">Primary DLT Entity<span className="text-vibrantPink">*</span></label>
                <select 
                    id="dltEntityId" 
                    value={dltEntityId} 
                    onChange={(e) => setDltEntityId(e.target.value)} 
                    className={`w-full bg-offWhite border ${isError('dlt entity') ? 'border-softRed' : 'border-softPinkBorder'} text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus`}
                    required
                >
                    <option value="">Select an approved DLT Entity</option>
                    {dltEntities.map(entity => (
                        <option key={entity.id} value={entity.id}>{entity.entityName} ({entity.entityId})</option>
                    ))}
                </select>
                 {dltEntities.length === 0 && <p className="text-xs text-warmAmber mt-2">You must have an approved DLT Entity to register a Sender ID.</p>}
            </div>
            <div>
                <label htmlFor="senderId" className="block text-sm font-medium text-charcoal mb-2">Sender ID (Header)<span className="text-vibrantPink">*</span></label>
                <input 
                    type="text" 
                    id="senderId" 
                    value={senderId} 
                    onChange={handleInputChange} 
                    placeholder="e.g., SETUIN"
                    maxLength={6}
                    className={`w-full bg-offWhite border ${isError('sender id') ? 'border-softRed shadow-error' : 'border-softPinkBorder'} text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus font-mono`} 
                    required 
                />
                <p className="text-xs text-lightGray mt-1">Must be exactly 6 characters. Alphanumeric, uppercase.</p>
            </div>
            <div>
                <label htmlFor="headerType" className="block text-sm font-medium text-charcoal mb-2">Header Type</label>
                <select 
                    id="headerType" 
                    value={headerType} 
                    onChange={(e) => setHeaderType(e.target.value)} 
                    className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus"
                >
                    <option>Promotional</option>
                    <option>Transactional</option>
                    <option>Service Implicit</option>
                    <option>Service Explicit</option>
                </select>
            </div>
            
            {error && <p className="text-sm text-softRed">{error}</p>}

            <div className="flex justify-end gap-4 pt-4">
                <button 
                    type="button" 
                    onClick={onCancel}
                    className="bg-offWhite text-vibrantPink font-semibold py-2 px-5 rounded-lg transition-all duration-300 border border-lightRose hover:bg-lightRose hover:text-darkMagenta hover:border-vibrantPink"
                >
                    Cancel
                </button>
                <button 
                    type="submit"
                    className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-5 rounded-lg transition-colors shadow-subtle hover:shadow-medium"
                >
                    Submit for Approval
                </button>
            </div>
        </form>
    );
};

export default RegisterSenderIdForm;