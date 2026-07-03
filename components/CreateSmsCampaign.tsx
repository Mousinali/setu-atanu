
import React, { useState, useMemo, useEffect } from 'react';
import Stepper from './Stepper';
// FIX: Replaced usePricing with useAccount to get pricing information from the correct context.
import { useAccount } from '../contexts/AccountContext';
import { useAuth } from '../contexts/AuthContext';
import { Channel, SenderId, ContactList } from '../types';
import { getContactLists } from '../services/contactService';

interface CreateSmsCampaignProps {
  onClose: () => void;
  senderIds: SenderId[];
}

const steps = ['Setup', 'Audience', 'Message', 'Review & Schedule'];

const dltTemplates = [
    { id: '12345', name: 'Login OTP', content: 'Dear Customer, your OTP for login is {#var#}. It is valid for 10 mins. - SETU' },
    { id: '12346', name: 'Promotional Offer', content: 'Special offer for you! Get 20% off on your next purchase. Use code NEW20. T&C apply. - SETU' },
    { id: '12347', name: 'Account Alert', content: 'Your account has been debited by Rs. {#var#}. Thank you for using our service. - SETU' },
];

const audienceTabs = [
    { id: 'list', name: 'Select from List' },
    { id: 'paste', name: 'Paste Numbers' },
    { id: 'upload', name: 'Upload CSV' },
];


const CreateSmsCampaign: React.FC<CreateSmsCampaignProps> = ({ onClose, senderIds }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const { currentUser } = useAuth();
    const { getRateForUser } = useAccount();
    
    // Loaded Lists
    const [contactLists, setContactLists] = useState<ContactList[]>([]);

    // Step 1 State
    const [campaignName, setCampaignName] = useState('');
    const [selectedSenderId, setSelectedSenderId] = useState('');
    
    // Step 2 State
    const [audienceType, setAudienceType] = useState<'list' | 'paste' | 'upload'>('list');
    const [selectedList, setSelectedList] = useState('');
    const [pastedNumbers, setPastedNumbers] = useState('');
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);

    // Step 3 State
    const [selectedTemplate, setSelectedTemplate] = useState('');
    
    // Step 4 State
    const [scheduleType, setScheduleType] = useState<'now' | 'later'>('now');
    const [scheduleDate, setScheduleDate] = useState(new Date().toISOString().split('T')[0]);
    const [scheduleTime, setScheduleTime] = useState(
      new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    );
    
    useEffect(() => {
        setContactLists(getContactLists());
    }, []);

    const nextStep = () => setCurrentStep(prev => (prev < steps.length ? prev + 1 : prev));
    const prevStep = () => setCurrentStep(prev => (prev > 1 ? prev - 1 : prev));
    
    const handleLaunch = () => {
        if (scheduleType === 'now') {
            alert('Campaign Launched!');
        } else {
            alert(`Campaign scheduled for ${scheduleDate} at ${scheduleTime}!`);
        }
        onClose();
    };

    const recipientCount = useMemo(() => {
        switch(audienceType) {
            case 'list':
                return contactLists.find(l => l.id === selectedList)?.count || 0;
            case 'paste':
                return pastedNumbers.split('\n').map(n => n.trim()).filter(Boolean).length;
            case 'upload':
                return 0; // In a real app, you'd parse the CSV to get a count.
            default:
                return 0;
        }
    }, [audienceType, selectedList, pastedNumbers, uploadedFile, contactLists]);

    const { rate, estimatedCost } = useMemo(() => {
        if (!currentUser) return { rate: 0, estimatedCost: 0 };
        const userRate = getRateForUser(currentUser.id, Channel.SMS);
        return {
            rate: userRate,
            estimatedCost: recipientCount * userRate
        }
    }, [currentUser, recipientCount, getRateForUser]);


    const isStep1Valid = campaignName.trim() !== '' && selectedSenderId !== '';
    const isStep2Valid = recipientCount > 0;
    const isStep3Valid = selectedTemplate !== '';

    const canGoNext = () => {
        switch(currentStep) {
            case 1: return isStep1Valid;
            case 2: return isStep2Valid;
            case 3: return isStep3Valid;
            default: return true;
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="animate-fade-in">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Campaign Setup</h3>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="campaignName" className="block text-sm font-medium text-charcoal mb-2">Campaign Name</label>
                                <input type="text" id="campaignName" value={campaignName} onChange={(e) => setCampaignName(e.target.value)} placeholder="e.g., Diwali Offer 2024" className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" />
                            </div>
                             <div>
                                <label htmlFor="senderId" className="block text-sm font-medium text-charcoal mb-2">Sender ID (Header)</label>
                                <select id="senderId" value={selectedSenderId} onChange={(e) => setSelectedSenderId(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus">
                                    <option value="">Select a Sender ID</option>
                                    {senderIds.map(s => <option key={s.id} value={s.id}>{s.id}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                );
            case 2:
                const pastedNumbersCount = pastedNumbers.split('\n').map(n => n.trim()).filter(n => n.length > 0).length;
                return (
                    <div className="animate-fade-in">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Select Audience</h3>
                        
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
                        
                        <div className="pt-4">
                            {audienceType === 'list' && (
                                <div className="animate-fade-in">
                                    <label htmlFor="contactList" className="block text-sm font-medium text-charcoal mb-2">Contact List</label>
                                    <select id="contactList" value={selectedList} onChange={(e) => setSelectedList(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus">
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
                                        placeholder="Paste one mobile number per line." 
                                        className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus font-mono"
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
                                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".csv" onChange={(e) => setUploadedFile(e.target.files ? e.target.files[0] : null)} />
                                                </label>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs leading-5 text-lightGray">CSV up to 10MB</p>
                                        </div>
                                    </div>
                                    {uploadedFile && (
                                        <p className="text-sm text-mediumGray mt-3 text-center">
                                            Selected file: <span className="font-semibold text-charcoal">{uploadedFile.name}</span> (Recipient count not available for preview)
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                );
            case 3:
                const template = dltTemplates.find(t => t.id === selectedTemplate);
                return (
                    <div className="animate-fade-in">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Compose Message</h3>
                        <div className="space-y-4">
                             <div>
                                <label htmlFor="template" className="block text-sm font-medium text-charcoal mb-2">DLT Approved Template</label>
                                <select id="template" value={selectedTemplate} onChange={(e) => setSelectedTemplate(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus">
                                    <option value="">Select a template</option>
                                    {dltTemplates.map(t => <option key={t.id} value={t.id}>{t.name} (ID: {t.id})</option>)}
                                </select>
                            </div>
                            {template && (
                                <div className="bg-palePink p-4 rounded-lg border border-softPinkBorder">
                                    <p className="text-sm text-charcoal font-medium">Message Preview:</p>
                                    <p className="text-mediumGray mt-2 whitespace-pre-wrap font-mono text-xs">{template.content}</p>
                                </div>
                            )}
                        </div>
                    </div>
                );
             case 4:
                return (
                    <div className="animate-fade-in">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Review & Schedule</h3>
                        <div className="space-y-3 bg-palePink p-4 rounded-lg border border-softPinkBorder">
                            <div className="flex justify-between"><span className="text-mediumGray">Campaign Name:</span> <span className="font-semibold text-charcoal">{campaignName || 'Not set'}</span></div>
                            <div className="flex justify-between"><span className="text-mediumGray">Sender ID:</span> <span className="font-semibold text-charcoal">{selectedSenderId || 'Not set'}</span></div>
                            <div className="flex justify-between"><span className="text-mediumGray">Audience Size:</span> <span className="font-semibold text-charcoal">{recipientCount.toLocaleString()} recipients</span></div>
                            <div className="flex justify-between"><span className="text-mediumGray">Template:</span> <span className="font-semibold text-charcoal">{dltTemplates.find(t => t.id === selectedTemplate)?.name || 'Not set'}</span></div>
                            <div className="border-t border-softPinkBorder pt-3 mt-3">
                                <div className="flex justify-between text-lg">
                                    <span className="text-mediumGray font-semibold">Estimated Cost:</span>
                                    <span className="font-bold text-vibrantPink">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(estimatedCost)}</span>
                                </div>
                                <p className="text-xs text-right text-lightGray">(at ₹{rate.toFixed(4)} per SMS)</p>
                            </div>
                        </div>
                        
                        <div className="mt-6">
                            <h4 className="text-md font-semibold text-charcoal mb-3">Scheduling Options</h4>
                            <fieldset className="space-y-3">
                                <legend className="sr-only">Scheduling Options</legend>
                                <div className="relative flex items-start">
                                    <div className="flex h-6 items-center">
                                        <input id="send-now" name="schedule-type" type="radio" checked={scheduleType === 'now'} onChange={() => setScheduleType('now')} className="h-4 w-4 accent-vibrantPink" />
                                    </div>
                                    <div className="ml-3 text-sm leading-6">
                                        <label htmlFor="send-now" className="font-medium text-charcoal cursor-pointer">Send Immediately</label>
                                        <p className="text-mediumGray">Launch the campaign as soon as you confirm.</p>
                                    </div>
                                </div>
                                <div className="relative flex items-start">
                                     <div className="flex h-6 items-center">
                                        <input id="schedule-later" name="schedule-type" type="radio" checked={scheduleType === 'later'} onChange={() => setScheduleType('later')} className="h-4 w-4 accent-vibrantPink" />
                                    </div>
                                    <div className="ml-3 text-sm leading-6">
                                        <label htmlFor="schedule-later" className="font-medium text-charcoal cursor-pointer">Schedule for Later</label>
                                        <p className="text-mediumGray">Set a future date and time for the campaign launch.</p>
                                    </div>
                                </div>
                            </fieldset>

                            {scheduleType === 'later' && (
                                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pl-9 animate-fade-in">
                                    <div>
                                        <label htmlFor="scheduleDate" className="block text-sm font-medium text-charcoal mb-2">Date</label>
                                        <input type="date" id="scheduleDate" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" />
                                    </div>
                                     <div>
                                        <label htmlFor="scheduleTime" className="block text-sm font-medium text-charcoal mb-2">Time</label>
                                        <input type="time" id="scheduleTime" value={scheduleTime} onChange={(e) => setScheduleTime(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" />
                                    </div>
                                </div>
                            )}
                        </div>

                         <div className="mt-6 bg-veryLightAmber border-l-4 border-warmAmber text-charcoal p-4 rounded-r-lg" role="alert">
                            <p className="font-bold">Final Confirmation</p>
                            <p className="text-sm">This is a final review. Once confirmed, the campaign cannot be stopped. Please ensure all details are correct.</p>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };


    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-semibold text-charcoal">Create New Bulk SMS Campaign</h2>
                    <p className="text-mediumGray mt-1">Follow the steps to launch your DLT-compliant campaign.</p>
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
                 <button 
                    onClick={prevStep} 
                    disabled={currentStep === 1}
                    className="bg-offWhite text-vibrantPink font-semibold py-2 px-5 rounded-lg transition-all duration-300 border border-lightRose hover:bg-lightRose hover:text-darkMagenta hover:border-vibrantPink disabled:bg-disabledGray disabled:text-mediumGray disabled:border-disabledGray disabled:cursor-not-allowed"
                >
                    Back
                </button>
                 {currentStep < steps.length ? (
                    <button 
                        onClick={nextStep} 
                        disabled={!canGoNext()}
                        className="bg-vibrantPink hover:bg-darkMagenta disabled:bg-disabledGray disabled:text-mediumGray disabled:cursor-not-allowed text-offWhite font-bold py-2 px-5 rounded-lg transition-colors"
                    >
                        Next: {steps[currentStep]}
                    </button>
                 ) : (
                    <button 
                        onClick={handleLaunch} 
                        className="bg-freshGreen hover:bg-darkerGreen text-offWhite font-bold py-2 px-5 rounded-lg transition-colors"
                    >
                        {scheduleType === 'now' ? 'Launch Now' : 'Schedule Campaign'}
                    </button>
                 )}
            </div>
        </div>
    );
};

export default CreateSmsCampaign;
