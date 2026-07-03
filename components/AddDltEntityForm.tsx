
import React, { useState } from 'react';

const TELECOM_PROVIDERS = [
    'Jio TrueConnect',
    'Airtel DLT',
    'Vodafone Idea (VI DLT)',
    'BSNL DLT',
    'Tata Teleservices',
    'STPL (SmartPing)',
];

interface AddDltEntityFormProps {
    onSubmit: (data: { entityName: string; entityId: string; provider: string; pan: string; gst: string }) => void;
    onCancel: () => void;
}

const AddDltEntityForm: React.FC<AddDltEntityFormProps> = ({ onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        entityName: '',
        entityId: '',
        provider: TELECOM_PROVIDERS[0],
        pan: '',
        gst: '',
    });
    const [kycFile, setKycFile] = useState<File | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setKycFile(e.target.files[0]);
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you would handle file upload here.
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
            <div>
                <label htmlFor="entityName" className="block text-sm font-medium text-charcoal mb-2">Entity/Organization Name</label>
                <input type="text" id="entityName" name="entityName" value={formData.entityName} onChange={handleChange} placeholder="e.g., CommHub Innovations Pvt Ltd" className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" required />
            </div>
            <div>
                <label htmlFor="entityId" className="block text-sm font-medium text-charcoal mb-2">Primary DLT Entity ID (PEID)</label>
                <input type="text" id="entityId" name="entityId" value={formData.entityId} onChange={handleChange} placeholder="e.g., 1101XXXXXXXXXX123" className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" required />
                <p className="text-xs text-lightGray mt-1">As provided by the telecom operator on their DLT portal.</p>
            </div>
            <div>
                <label htmlFor="provider" className="block text-sm font-medium text-charcoal mb-2">Telecom Provider</label>
                <select id="provider" name="provider" value={formData.provider} onChange={handleChange} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus">
                    {TELECOM_PROVIDERS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="pan" className="block text-sm font-medium text-charcoal mb-2">PAN Card Number</label>
                    <input type="text" id="pan" name="pan" value={formData.pan} onChange={handleChange} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" required />
                </div>
                 <div>
                    <label htmlFor="gst" className="block text-sm font-medium text-charcoal mb-2">GST Registration Number</label>
                    <input type="text" id="gst" name="gst" value={formData.gst} onChange={handleChange} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" required />
                </div>
            </div>
             <div>
                <label htmlFor="kycFile" className="block text-sm font-medium text-charcoal mb-2">KYC Document Upload</label>
                <div className="mt-2 flex justify-center rounded-lg border border-dashed border-softPinkBorder px-6 py-6 bg-softCream">
                    <div className="text-center">
                        <svg className="mx-auto h-10 w-10 text-lightRose" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
                        <div className="mt-4 flex text-sm leading-6 text-mediumGray">
                            <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-semibold text-vibrantPink focus-within:outline-none focus-within:ring-2 focus-within:ring-vibrantPink focus-within:ring-offset-2 hover:text-darkMagenta">
                                <span>{kycFile ? 'File selected' : 'Upload a file'}</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs leading-5 text-lightGray">{kycFile ? kycFile.name : 'PDF, PNG, JPG up to 5MB'}</p>
                    </div>
                </div>
             </div>

            <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={onCancel} className="bg-offWhite text-vibrantPink font-semibold py-2 px-5 rounded-lg transition-all duration-300 border border-lightRose hover:bg-lightRose hover:text-darkMagenta hover:border-vibrantPink">Cancel</button>
                <button type="submit" className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-5 rounded-lg transition-colors shadow-subtle hover:shadow-medium">Submit for Verification</button>
            </div>
        </form>
    );
};

export default AddDltEntityForm;
