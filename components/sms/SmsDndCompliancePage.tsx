
import React, { useState } from 'react';

const mockBlacklist = [
    { number: '+919876543210', reason: 'User Opt-out', dateAdded: '2024-06-15' },
    { number: '+919123456789', reason: 'Manual Entry', dateAdded: '2024-05-20' },
    { number: '+918887776665', reason: 'User Opt-out', dateAdded: '2024-04-10' },
];

const SmsDndCompliancePage: React.FC = () => {
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [blacklist, setBlacklist] = useState(mockBlacklist);
    const [newBlacklistNumber, setNewBlacklistNumber] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setUploadedFile(e.target.files[0]);
        }
    };
    
    const handleScrubList = () => {
        if (!uploadedFile) {
            alert('Please select a file to scrub.');
            return;
        }
        alert(`Scrubbing list from file: ${uploadedFile.name}. This is a demo.`);
        // Reset file input after "processing"
        setUploadedFile(null);
    };

    const handleAddToBlacklist = (e: React.FormEvent) => {
        e.preventDefault();
        if (newBlacklistNumber.trim() === '') return;
        
        const newEntry = {
            number: newBlacklistNumber.trim(),
            reason: 'Manual Entry',
            dateAdded: new Date().toISOString().split('T')[0],
        };
        
        setBlacklist(prev => [newEntry, ...prev]);
        setNewBlacklistNumber('');
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* DND Scrubbing Section */}
            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="text-lg font-semibold text-charcoal mb-2">DND / NDNC List Scrubbing</h3>
                <p className="text-sm text-mediumGray mb-4">Upload your contact list (CSV) to check against the National Do Not Call registry before sending campaigns.</p>
                
                <div className="mt-2 flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex-grow w-full">
                        <label htmlFor="file-upload" className="sr-only">Choose file</label>
                        <div className="flex justify-center items-center w-full rounded-lg border-2 border-dashed border-softPinkBorder px-6 py-10 bg-softCream hover:border-vibrantPink transition-colors">
                            <div className="text-center">
                                <svg className="mx-auto h-12 w-12 text-lightRose" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 019 9v.375M10.125 2.25A3.375 3.375 0 0113.5 5.625v1.5c0 .621.504 1.125 1.125 1.125h1.5a3.375 3.375 0 013.375 3.375M9 15l2.25 2.25L15 12" />
                                </svg>
                                <div className="mt-4 flex text-sm leading-6 text-mediumGray">
                                    <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-semibold text-vibrantPink focus-within:outline-none focus-within:ring-2 focus-within:ring-vibrantPink focus-within:ring-offset-2 hover:text-darkMagenta">
                                        <span>{uploadedFile ? 'Replace file' : 'Upload a file'}</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".csv" onChange={handleFileChange} />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                <p className="text-xs leading-5 text-lightGray">{uploadedFile ? uploadedFile.name : 'CSV up to 10MB'}</p>
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={handleScrubList}
                        disabled={!uploadedFile}
                        className="w-full sm:w-auto bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2.5 px-6 rounded-lg transition-colors flex items-center justify-center shadow-subtle hover:shadow-medium disabled:bg-disabledGray disabled:cursor-not-allowed">
                        Scrub List Now
                    </button>
                </div>
            </div>

            {/* Internal Blacklist Section */}
            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="text-lg font-semibold text-charcoal mb-2">Internal Blacklist Management</h3>
                <p className="text-sm text-mediumGray mb-4">Manage numbers that have opted out directly from your communications. These numbers will be excluded from all campaigns.</p>
                
                <form onSubmit={handleAddToBlacklist} className="flex flex-col sm:flex-row gap-4 mb-4">
                    <input 
                        type="text" 
                        value={newBlacklistNumber}
                        onChange={(e) => setNewBlacklistNumber(e.target.value)}
                        placeholder="Enter phone number to blacklist (e.g., +91...)" 
                        className="flex-grow bg-offWhite border border-softPinkBorder rounded-lg p-2.5 text-sm focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink"
                    />
                    <button type="submit" className="w-full sm:w-auto bg-offWhite hover:bg-palePink text-charcoal font-semibold py-2.5 px-5 rounded-lg border border-softPinkBorder hover:border-vibrantPink transition-colors">
                        Add to Blacklist
                    </button>
                </form>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-mediumGray">
                        <thead className="text-xs text-charcoal uppercase bg-palePink">
                            <tr>
                                <th className="px-6 py-3">Phone Number</th>
                                <th className="px-6 py-3">Reason</th>
                                <th className="px-6 py-3">Date Added</th>
                                <th className="px-6 py-3 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {blacklist.map((item, index) => (
                                <tr key={index} className="border-b border-veryLightPink">
                                    <td className="px-6 py-4 font-mono font-medium text-charcoal">{item.number}</td>
                                    <td className="px-6 py-4">{item.reason}</td>
                                    <td className="px-6 py-4">{item.dateAdded}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="font-medium text-softRed hover:underline">Remove</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SmsDndCompliancePage;
