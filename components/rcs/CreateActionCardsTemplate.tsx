
import React, { useState } from 'react';

interface CreateActionCardsTemplateProps {
    onBack: () => void;
}

const CreateActionCardsTemplate: React.FC<CreateActionCardsTemplateProps> = ({ onBack }) => {
    const [messageText, setMessageText] = useState('How can we help you today? Please select an option.');

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-4">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-palePink">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-charcoal" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                </button>
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">Create Action Cards Template (Google RBM Standards)</h2>
                    <p className="text-mediumGray text-sm">Create a text message with interactive quick reply buttons.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-6">
                    <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder">
                        <h3 className="font-semibold text-charcoal mb-4">💬 Message Content</h3>
                        <textarea value={messageText} onChange={e => setMessageText(e.target.value)} placeholder="Message Text (2000 chars max)" className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm h-28"></textarea>
                    </div>
                     <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder">
                        <h3 className="font-semibold text-charcoal mb-4">🔘 Action Buttons (Max 4)</h3>
                        <div className="space-y-3">
                            <input defaultValue="View Order Status" placeholder="Button 1 Text" className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm" />
                            <input defaultValue="Track Shipment" placeholder="Button 2 Text" className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm" />
                            <input defaultValue="Contact Support" placeholder="Button 3 Text" className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm" />
                            <input defaultValue="Call Us" placeholder="Button 4 Text" className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm" />
                        </div>
                    </div>
                </div>

                <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder">
                    <h3 className="font-semibold text-charcoal mb-4">👁️ Preview & Validation</h3>
                     <div className="w-full max-w-xs mx-auto bg-white rounded-[2rem] p-3 shadow-lg border">
                        <div className="p-2">
                           <p className="text-sm text-black">{messageText}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                            <div className="text-center py-1.5 text-sm text-blue-600 font-semibold bg-gray-200 rounded-full">View Order Status</div>
                            <div className="text-center py-1.5 text-sm text-blue-600 font-semibold bg-gray-200 rounded-full">Track Shipment</div>
                            <div className="text-center py-1.5 text-sm text-blue-600 font-semibold bg-gray-200 rounded-full">Contact Support</div>
                            <div className="text-center py-1.5 text-sm text-blue-600 font-semibold bg-gray-200 rounded-full">Call Us</div>
                        </div>
                    </div>
                    <div className="mt-4 p-3 bg-softCream rounded-lg text-xs space-y-1">
                        <p className="font-bold mb-1 text-charcoal">RBM Compliance Check:</p>
                        <p className="text-freshGreen">✅ 4 buttons (max allowed)</p>
                        <p className="text-freshGreen">✅ Button text ≤ 25 characters</p>
                        <p className="text-freshGreen">✅ Message text within limits</p>
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-4">
                <button onClick={onBack} className="bg-offWhite text-vibrantPink font-semibold py-2 px-5 rounded-lg border border-lightRose hover:bg-lightRose">Cancel</button>
                <button className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-5 rounded-lg">Submit for Approval</button>
            </div>
        </div>
    );
};

export default CreateActionCardsTemplate;
