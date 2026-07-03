
import React, { useState } from 'react';

interface CreateRichMediaTemplateProps {
    onBack: () => void;
}

const CreateRichMediaTemplate: React.FC<CreateRichMediaTemplateProps> = ({ onBack }) => {
    const [templateName, setTemplateName] = useState('Product Launch Banner');
    const [cardTitle, setCardTitle] = useState('Discover Our Latest Collection');
    const [cardDescription, setCardDescription] = useState('Explore our new arrivals with exclusive discounts...');
    const [image, setImage] = useState<{name: string, size: string, res: string, ratio: string} | null>({name: 'product-banner.jpg', size: '1.2 MB', res: '1440x720px', ratio: '2:1'});

    return (
        <div className="space-y-6 animate-fade-in">
             <div className="flex items-center gap-4">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-palePink">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-charcoal" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                </button>
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">Create Rich Media Template (Google RBM Standards)</h2>
                    <p className="text-mediumGray text-sm">Design a single, high-impact message with an image or video.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                     {/* Template Basics */}
                    <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder">
                        <h3 className="font-semibold text-charcoal mb-4">📝 Template Basics</h3>
                        <div className="space-y-4">
                            <input value={templateName} onChange={e => setTemplateName(e.target.value)} placeholder="Template Name (internal)" className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm"/>
                            <textarea placeholder="Template Description" className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm h-20"></textarea>
                        </div>
                    </div>
                    {/* Media Content */}
                    <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder">
                        <h3 className="font-semibold text-charcoal mb-4">🖼️ Rich Media Content</h3>
                        <div className="mt-2 flex justify-center rounded-lg border border-dashed border-softPinkBorder px-6 py-10 bg-softCream">
                            <div className="text-center">
                                <svg className="mx-auto h-12 w-12 text-lightRose" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
                                <p className="mt-4 text-sm text-vibrantPink font-semibold cursor-pointer">Upload Image or Video</p>
                                <p className="text-xs text-mediumGray">JPG, PNG, GIF, MP4. 2MB max for images, 10MB for videos.</p>
                            </div>
                        </div>
                    </div>
                     {/* Text Content */}
                    <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder">
                        <h3 className="font-semibold text-charcoal mb-4">📝 Text Content</h3>
                         <div className="space-y-4">
                            <input value={cardTitle} onChange={e => setCardTitle(e.target.value)} placeholder="Card Title (80 chars max)" maxLength={80} className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm"/>
                            <textarea value={cardDescription} onChange={e => setCardDescription(e.target.value)} placeholder="Card Description (2000 chars max)" maxLength={2000} className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm h-24"></textarea>
                        </div>
                    </div>
                     {/* Action Buttons */}
                    <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder">
                        <h3 className="font-semibold text-charcoal mb-4">🔘 Action Buttons (Max 4)</h3>
                        <div className="space-y-3">
                            <input placeholder="Button 1 Text (e.g., Shop Now)" className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm" />
                            <input placeholder="Button 2 Text (e.g., View Details)" className="w-full bg-softCream border border-softPinkBorder rounded-lg p-2.5 text-sm" />
                        </div>
                    </div>
                </div>

                {/* Preview */}
                <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder">
                    <h3 className="font-semibold text-charcoal mb-4">👁️ Preview & Validation</h3>
                    <div className="w-full max-w-xs mx-auto bg-white rounded-[2rem] p-3 shadow-lg border">
                        <div className="bg-gray-100 rounded-lg p-2">
                            {image ? <div className="aspect-[2/1] bg-gray-300 rounded flex items-center justify-center text-gray-500 text-sm">Image: {image.name}</div> : <div className="aspect-[2/1] bg-gray-300 rounded"></div>}
                            <div className="p-2">
                                <p className="font-bold text-sm text-black">{cardTitle}</p>
                                <p className="text-xs text-gray-600 mt-1">{cardDescription}</p>
                            </div>
                            <div className="flex gap-2 mt-2">
                                <div className="flex-1 text-center py-1.5 text-sm text-blue-600 font-semibold bg-gray-200 rounded-full">Shop Now</div>
                                <div className="flex-1 text-center py-1.5 text-sm text-blue-600 font-semibold bg-gray-200 rounded-full">View Details</div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-4 p-3 bg-softCream rounded-lg text-xs space-y-1">
                        <p className="font-bold mb-1 text-charcoal">RBM Compliance Check:</p>
                        <p className="text-freshGreen">✅ Image specifications valid</p>
                        <p className="text-freshGreen">✅ Text character limits met</p>
                        <p className="text-freshGreen">✅ All URLs valid & HTTPS</p>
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

export default CreateRichMediaTemplate;
