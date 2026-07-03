
import React, { useState, useMemo, useEffect } from 'react';
import Stepper from '../Stepper';
import { useAccount } from '../../contexts/AccountContext';
import { useAuth } from '../../contexts/AuthContext';
import { Channel, WhatsAppTemplateCategory, ContactList } from '../../types';
import { getContactLists } from '../../services/contactService';

interface CreateWhatsAppCampaignProps {
  onClose: () => void;
}

const steps = ['Compliance', 'Template', 'Audience', 'Review & Schedule'];

const audienceTabs = [
    { id: 'list', name: 'Select from List' },
    { id: 'paste', name: 'Paste Numbers' },
    { id: 'upload', name: 'Upload CSV' },
];

const mockTemplates = [
    { id: '1', name: 'Summer Sale Promo', category: 'Marketing' as WhatsAppTemplateCategory, content: 'Hey {{1}}! Our summer sale is here! Get 50% off on all items. Shop now: {{2}}' },
    { id: '2', name: 'Order Confirmation', category: 'Utility' as WhatsAppTemplateCategory, content: 'Hi {{1}}, your order #{{2}} has been confirmed. We will notify you once it ships.' },
    { id: '3', name: 'Post Purchase Feedback', category: 'Utility' as WhatsAppTemplateCategory, content: 'Thanks for your purchase, {{1}}! How was your experience? Rate us here: {{2}}' },
];

const CreateWhatsAppCampaign: React.FC<CreateWhatsAppCampaignProps> = ({ onClose }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const { currentUser } = useAuth();
    const { getRateForUser } = useAccount();
    
    const [contactLists, setContactLists] = useState<ContactList[]>([]);

    const [complianceAccepted, setComplianceAccepted] = useState(false);
    const [campaignName, setCampaignName] = useState('');
    const [selectedTemplate, setSelectedTemplate] = useState('');
    
    // Audience State
    const [audienceType, setAudienceType] = useState<'list' | 'paste' | 'upload'>('list');
    const [selectedList, setSelectedList] = useState('');
    const [pastedNumbers, setPastedNumbers] = useState('');
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [uploadCount, setUploadCount] = useState(0);

    const [consentConfirmed, setConsentConfirmed] = useState(false);
    const [scheduleType, setScheduleType] = useState<'now' | 'later'>('now');
    const [scheduleDate, setScheduleDate] = useState(new Date().toISOString().split('T')[0]);
    const [scheduleTime, setScheduleTime] = useState(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));

    useEffect(() => {
        setContactLists(getContactLists());
    }, []);

    const nextStep = () => setCurrentStep(prev => prev + 1);
    const prevStep = () => setCurrentStep(prev => prev - 1);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        setUploadedFile(file);
        if (file) {
            // Simulate parsing logic (random count between 50 and 500)
            const count = Math.floor(Math.random() * 450) + 50;
            setUploadCount(count);
        } else {
            setUploadCount(0);
        }
    };

    const recipientCount = useMemo(() => {
        switch(audienceType) {
            case 'list':
                return contactLists.find(l => l.id === selectedList)?.count || 0;
            case 'paste':
                return pastedNumbers.split('\n').map(n => n.trim()).filter(Boolean).length;
            case 'upload':
                return uploadCount;
            default:
                return 0;
        }
    }, [audienceType, selectedList, pastedNumbers, contactLists, uploadCount]);

    const templateDetails = useMemo(() => mockTemplates.find(t => t.id === selectedTemplate), [selectedTemplate]);

    const { rate, estimatedCost } = useMemo(() => {
        if (!currentUser || !templateDetails) return { rate: 0, estimatedCost: 0 };
        const userRate = getRateForUser(currentUser.id, Channel.WhatsApp, templateDetails.category);
        return { rate: userRate, estimatedCost: recipientCount * userRate };
    }, [currentUser, recipientCount, getRateForUser, templateDetails]);
    
    const canGoNext = () => {
        switch(currentStep) {
            case 1: return complianceAccepted;
            case 2: return campaignName.trim() !== '' && selectedTemplate !== '';
            case 3: 
                const hasAudience = (audienceType === 'list' && selectedList !== '') || 
                                    (audienceType === 'paste' && recipientCount > 0) ||
                                    (audienceType === 'upload' && uploadedFile !== null);
                return hasAudience && consentConfirmed;
            default: return true;
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1: // Compliance
                return (
                    <div className="animate-fade-in text-center max-w-2xl mx-auto">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">WhatsApp Campaign Compliance</h3>
                        <div className="bg-palePink p-6 rounded-lg border border-softPinkBorder text-left space-y-4 text-sm text-mediumGray">
                            <p><strong>Opt-in is Mandatory:</strong> You can ONLY send messages to users who have explicitly consented to receive them. Sending unsolicited messages will lead to account suspension by Meta.</p>
                            <p><strong>No NDNC/DND Check:</strong> WhatsApp operates on its own opt-in system. Do NOT use a general DND-scrubbed list. Users must have opted-in specifically for WhatsApp communication.</p>
                            <p><strong>Quality Score:</strong> Your account has a quality score (1-100). If it falls below 87%, your account may be restricted. Ensure your content is valuable and relevant.</p>
                        </div>
                        <div className="mt-6 flex items-center justify-center">
                            <input id="accept-compliance" type="checkbox" checked={complianceAccepted} onChange={(e) => setComplianceAccepted(e.target.checked)} className="h-5 w-5 accent-vibrantPink" />
                            <label htmlFor="accept-compliance" className="ml-3 text-sm font-medium text-charcoal">I understand and agree to Meta's WhatsApp Business Policy.</label>
                        </div>
                    </div>
                );
            case 2: // Template
                return (
                    <div className="animate-fade-in max-w-2xl mx-auto">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Campaign Setup & Template</h3>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="campaignName" className="block text-sm font-medium text-charcoal mb-2">Campaign Name</label>
                                <input type="text" id="campaignName" value={campaignName} onChange={(e) => setCampaignName(e.target.value)} placeholder="e.g., Summer Sale 2024" className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                            </div>
                            <div>
                                <label htmlFor="template" className="block text-sm font-medium text-charcoal mb-2">Select Approved Meta Template</label>
                                <select id="template" value={selectedTemplate} onChange={(e) => setSelectedTemplate(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5">
                                    <option value="">Choose a template</option>
                                    {mockTemplates.map(t => <option key={t.id} value={t.id}>{t.name} ({t.category})</option>)}
                                </select>
                            </div>
                            {templateDetails && (
                                <div className="bg-palePink p-4 rounded-lg border border-softPinkBorder">
                                    <p className="text-sm text-charcoal font-medium">Template Preview:</p>
                                    <p className="text-mediumGray mt-2 whitespace-pre-wrap font-mono text-xs">{templateDetails.content}</p>
                                    <p className="text-xs text-vibrantPink mt-2 font-semibold">Cost per message: ₹{rate.toFixed(2)} ({templateDetails.category})</p>
                                </div>
                            )}
                        </div>
                    </div>
                );
            case 3: // Audience
                const pastedNumbersCount = pastedNumbers.split('\n').map(n => n.trim()).filter(n => n.length > 0).length;
                return (
                    <div className="animate-fade-in max-w-2xl mx-auto">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Select Audience</h3>
                        
                        {/* Tabs */}
                        <div className="mb-4">
                            <nav className="flex space-x-2 border-b border-softPinkBorder" aria-label="Tabs">
                                {audienceTabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setAudienceType(tab.id as any)}
                                        className={`${
                                            audienceType === tab.id
                                                ? 'bg-vibrantPink text-offWhite'
                                                : 'text-mediumGray hover:bg-lightRose hover:text-darkMagenta'
                                        } -mb-px py-3 px-4 font-medium text-sm rounded-t-lg transition-colors focus:outline-none focus:ring-2 focus:ring-vibrantPink focus:ring-offset-2`}
                                    >
                                        {tab.name}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        <div className="pt-4 space-y-4">
                            {audienceType === 'list' && (
                                <div className="animate-fade-in">
                                    <label htmlFor="contactList" className="block text-sm font-medium text-charcoal mb-2">WhatsApp Opt-in List</label>
                                    <select id="contactList" value={selectedList} onChange={(e) => setSelectedList(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5">
                                        <option value="">Select a contact list</option>
                                        {contactLists.map(l => <option key={l.id} value={l.id}>{l.name} ({l.count.toLocaleString()})</option>)}
                                    </select>
                                    {recipientCount > 0 && <p className="text-sm text-mediumGray mt-2">Estimated recipients: {recipientCount.toLocaleString()}</p>}
                                </div>
                            )}

                            {audienceType === 'paste' && (
                                <div className="animate-fade-in">
                                    <label htmlFor="pastedNumbers" className="block text-sm font-medium text-charcoal mb-2">Paste Numbers</label>
                                    <textarea 
                                        id="pastedNumbers" 
                                        rows={8} 
                                        value={pastedNumbers} 
                                        onChange={(e) => setPastedNumbers(e.target.value)} 
                                        placeholder="Paste one mobile number per line (e.g., +919876543210)." 
                                        className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 font-mono"
                                    ></textarea>
                                    <p className="text-sm text-mediumGray mt-2">
                                        Estimated recipients: <span className="font-semibold text-charcoal">{pastedNumbersCount.toLocaleString()}</span>
                                    </p>
                                </div>
                            )}

                            {audienceType === 'upload' && (
                                <div className="animate-fade-in">
                                    <label htmlFor="csvUpload" className="block text-sm font-medium text-charcoal mb-2">Upload CSV File</label>
                                    <div className="mt-2 flex justify-center rounded-lg border border-dashed border-softPinkBorder px-6 py-10 bg-softCream">
                                        <div className="text-center">
                                            <svg className="mx-auto h-12 w-12 text-lightRose" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625a1.875 1.875 0 00-1.875 1.875v17.25a1.875 1.875 0 001.875 1.875h12.75a1.875 1.875 0 001.875-1.875V10.5M8.25 9.75h2.25M8.25 12h5.25m-5.25 2.25h3" />
                                            </svg>
                                            <div className="mt-4 flex text-sm leading-6 text-mediumGray">
                                                <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-semibold text-vibrantPink focus-within:outline-none focus-within:ring-2 focus-within:ring-vibrantPink focus-within:ring-offset-2 hover:text-darkMagenta">
                                                    <span>{uploadedFile ? 'Replace file' : 'Upload a file'}</span>
                                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".csv" onChange={handleFileUpload} />
                                                </label>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs leading-5 text-lightGray">CSV up to 10MB</p>
                                        </div>
                                    </div>
                                    {uploadedFile && (
                                        <p className="text-sm text-mediumGray mt-3 text-center">
                                            Selected file: <span className="font-semibold text-charcoal">{uploadedFile.name}</span>
                                            <br />
                                            <span className="text-xs text-freshGreen">Analyzed: {uploadCount} contacts found.</span>
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="mt-6 flex items-start bg-veryLightAmber border-l-4 border-warmAmber p-4 rounded-r-lg">
                                <input id="confirm-consent" type="checkbox" checked={consentConfirmed} onChange={(e) => setConsentConfirmed(e.target.checked)} className="h-5 w-5 accent-vibrantPink mt-1" />
                                <label htmlFor="confirm-consent" className="ml-3 text-sm text-charcoal">I confirm that every contact in this list has explicitly opted-in to receive WhatsApp messages from my business.</label>
                            </div>
                        </div>
                    </div>
                );
            case 4: // Review
                const audienceDisplay = 
                    audienceType === 'list' ? `${contactLists.find(l => l.id === selectedList)?.name} (${recipientCount.toLocaleString()})` :
                    audienceType === 'paste' ? `Pasted List (${recipientCount.toLocaleString()})` :
                    uploadedFile ? `File: ${uploadedFile.name} (${recipientCount.toLocaleString()})` : 'Unknown';

                return (
                     <div className="animate-fade-in max-w-2xl mx-auto">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Review & Schedule</h3>
                        <div className="space-y-3 bg-palePink p-4 rounded-lg border border-softPinkBorder">
                            <div className="flex justify-between"><span className="text-mediumGray">Campaign:</span> <span className="font-semibold text-charcoal">{campaignName}</span></div>
                            <div className="flex justify-between"><span className="text-mediumGray">Template:</span> <span className="font-semibold text-charcoal">{templateDetails?.name}</span></div>
                            <div className="flex justify-between"><span className="text-mediumGray">Audience:</span> <span className="font-semibold text-charcoal">{audienceDisplay}</span></div>
                            <div className="border-t border-softPinkBorder pt-3 mt-3">
                                <div className="flex justify-between text-lg">
                                    <span className="text-mediumGray font-semibold">Estimated Cost:</span>
                                    <span className="font-bold text-vibrantPink">{formatCurrency(estimatedCost)}</span>
                                </div>
                                <p className="text-xs text-right text-lightGray">(at ₹{rate.toFixed(2)} per {templateDetails?.category} message)</p>
                            </div>
                        </div>
                         <div className="mt-6">
                             <h4 className="text-md font-semibold text-charcoal mb-3">Scheduling Options</h4>
                             <div className="flex gap-4 rounded-lg bg-softCream p-1">
                                <button onClick={() => setScheduleType('now')} className={`w-full p-2 text-sm font-semibold rounded-md transition-colors ${scheduleType === 'now' ? 'bg-vibrantPink text-offWhite' : 'hover:bg-palePink'}`}>Send Immediately</button>
                                <button onClick={() => setScheduleType('later')} className={`w-full p-2 text-sm font-semibold rounded-md transition-colors ${scheduleType === 'later' ? 'bg-vibrantPink text-offWhite' : 'hover:bg-palePink'}`}>Schedule for Later</button>
                             </div>
                             {scheduleType === 'later' && (
                                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                                    <input type="date" value={scheduleDate} onChange={e => setScheduleDate(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                                    <input type="time" value={scheduleTime} onChange={e => setScheduleTime(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                                </div>
                             )}
                        </div>
                        <div className="mt-6 text-xs text-mediumGray bg-softCream p-3 rounded-lg">
                            <strong>24-Hour Service Window:</strong> If a user replies, a 24-hour window opens during which you can send free-form "Service" messages. After 24 hours, you must use a pre-approved template to re-initiate conversation.
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-semibold text-charcoal">Create New WhatsApp Campaign</h2>
                    <p className="text-mediumGray mt-1">Create Meta-compliant WhatsApp campaigns.</p>
                </div>
                 <button onClick={onClose} className="text-mediumGray hover:text-charcoal">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
            <div className="bg-offWhite p-8 rounded-xl border border-softPinkBorder shadow-subtle">
                <Stepper steps={steps} currentStep={currentStep} />
                <div className="mt-12 min-h-[350px]">
                    {renderStepContent()}
                </div>
            </div>
            <div className="flex justify-between items-center">
                 <button onClick={prevStep} disabled={currentStep === 1} className="bg-offWhite text-vibrantPink font-semibold py-2 px-5 rounded-lg border border-lightRose hover:bg-lightRose disabled:opacity-50">Back</button>
                 {currentStep < steps.length ? (
                    <button onClick={nextStep} disabled={!canGoNext()} className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-5 rounded-lg disabled:bg-disabledGray">Next: {steps[currentStep]}</button>
                 ) : (
                    <button onClick={onClose} className="bg-freshGreen hover:bg-darkerGreen text-offWhite font-bold py-2 px-5 rounded-lg">{scheduleType === 'now' ? 'Launch Now' : 'Schedule Campaign'}</button>
                 )}
            </div>
        </div>
    );
};

export default CreateWhatsAppCampaign;
