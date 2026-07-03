
import React from 'react';

interface CreateCarouselTemplateProps {
    onBack: () => void;
}

const CreateCarouselTemplate: React.FC<CreateCarouselTemplateProps> = ({ onBack }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-4">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-palePink">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-charcoal" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                </button>
                <div>
                    <h2 className="text-2xl font-bold text-charcoal">Create Carousel Template (Google RBM Standards)</h2>
                    <p className="text-mediumGray text-sm">Combine multiple rich media cards into a single, swipeable message.</p>
                </div>
            </div>

            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder">
                <h3 className="font-semibold text-charcoal mb-4">🎠 Carousel Cards Builder (3 of 10 max)</h3>
                <div className="flex space-x-4 overflow-x-auto p-4 bg-softCream rounded-lg">
                    {/* Card 1 */}
                    <div className="flex-shrink-0 w-64 bg-offWhite p-3 rounded-lg border border-softPinkBorder">
                        <div className="aspect-[4/3] bg-gray-300 rounded mb-2"></div>
                        <p className="font-bold text-sm text-charcoal">Premium Headphones</p>
                        <p className="text-xs text-mediumGray">Crystal clear sound...</p>
                    </div>
                    {/* Card 2 */}
                    <div className="flex-shrink-0 w-64 bg-offWhite p-3 rounded-lg border border-softPinkBorder">
                        <div className="aspect-[4/3] bg-gray-300 rounded mb-2"></div>
                        <p className="font-bold text-sm text-charcoal">Wireless Speaker</p>
                        <p className="text-xs text-mediumGray">360° audio experience...</p>
                    </div>
                     {/* Card 3 */}
                    <div className="flex-shrink-0 w-64 bg-offWhite p-3 rounded-lg border border-softPinkBorder">
                        <div className="aspect-[4/3] bg-gray-300 rounded mb-2"></div>
                        <p className="font-bold text-sm text-charcoal">Phone Stand</p>
                        <p className="text-xs text-mediumGray">Perfect for your desk...</p>
                    </div>
                    {/* Add Card */}
                     <div className="flex-shrink-0 w-64 flex items-center justify-center bg-transparent p-3 rounded-lg border-2 border-dashed border-lightRose">
                        <button className="text-vibrantPink font-semibold text-sm">+ Add Card</button>
                    </div>
                </div>
                 <div className="mt-4 p-3 bg-palePink rounded-lg text-xs">
                    <p className="font-bold mb-1 text-charcoal">RBM Carousel Specs:</p>
                    <p><strong>Cards:</strong> 2-10 cards allowed. | <strong>Image per card:</strong> 1MB max, 4:3 ratio. | <strong>Buttons per card:</strong> 4 max.</p>
                </div>
            </div>

            <div className="flex justify-end gap-4">
                <button onClick={onBack} className="bg-offWhite text-vibrantPink font-semibold py-2 px-5 rounded-lg border border-lightRose hover:bg-lightRose">Cancel</button>
                <button className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-5 rounded-lg">Submit for Approval</button>
            </div>
        </div>
    );
};

export default CreateCarouselTemplate;
