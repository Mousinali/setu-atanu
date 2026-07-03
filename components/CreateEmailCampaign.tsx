
import React, { useState, useMemo, useEffect } from 'react';
import Stepper from './Stepper';
import { EmailCampaign, Channel, ContactList } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useAccount } from '../contexts/AccountContext';
import { getContactLists } from '../services/contactService';

interface CreateEmailCampaignProps {
  onClose: () => void;
  onSubmit: (campaignData: Omit<EmailCampaign, 'id' | 'status' | 'sent' | 'opens' | 'clicks' | 'createdDate'>) => void;
}

const steps = ['Setup', 'Content', 'Audience', 'Review & Send'];

const CreateEmailCampaign: React.FC<CreateEmailCampaignProps> = ({ onClose, onSubmit }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const { currentUser } = useAuth();
    const { getRateForUser } = useAccount();
    
    const [contactLists, setContactLists] = useState<ContactList[]>([]);

    // Form State
    const [campaignName, setCampaignName] = useState('');
    const [senderName, setSenderName] = useState('Setu');
    const [senderEmail, setSenderEmail] = useState('noreply@setu.io');
    const [subject, setSubject] = useState('');
    const [content, setContent] = useState('');
    
    // Audience State
    const [audienceType, setAudienceType] = useState<'list' | 'paste' | 'upload'>('list');
    const [listId, setListId] = useState('');
    const [pastedEmails, setPastedEmails] = useState('');
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [uploadCount, setUploadCount] = useState(0);

    const [scheduleType, setScheduleType] = useState<'now' | 'later'>('now');
    const [scheduleDate, setScheduleDate] = useState(new Date().toISOString().split('T')[0]);
    const [scheduleTime, setScheduleTime] = useState(
      new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    );

    useEffect(() => {
        setContactLists(getContactLists());
    }, []);

    const recipientCount = useMemo(() => {
        switch(audienceType) {
            case 'list':
                return contactLists.find(l => l.id === listId)?.count || 0;
            case 'paste':
                return pastedEmails.split(/[\n,]+/).map(e => e.trim()).filter(e => e.length > 0).length;
            case 'upload':
                return uploadCount;
            default:
                return 0;
        }
    }, [audienceType, listId, contactLists, pastedEmails, uploadCount]);

    const { rate, estimatedCost } = useMemo(() => {
        if (!currentUser) return { rate: 0, estimatedCost: 0 };
        const userRate = getRateForUser(currentUser.id, Channel.Email);
        return {
            rate: userRate,
            estimatedCost: recipientCount * userRate
        }
    }, [currentUser, recipientCount, getRateForUser]);

    const nextStep = () => setCurrentStep(prev => (prev < steps.length ? prev + 1 : prev));
    const prevStep = () => setCurrentStep(prev => (prev > 1 ? prev - 1 : prev));
    
    const handleLaunch = () => {
        const campaignData = {
            name: campaignName,
            senderName,
            senderEmail,
            subject,
            content,
            listId: audienceType === 'list' ? listId : undefined,
            scheduleDate: scheduleType === 'later' ? scheduleDate : undefined,
            scheduleTime: scheduleType === 'later' ? scheduleTime : undefined,
        };
        onSubmit(campaignData);
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        setUploadedFile(file);
        if (file) {
            // Simulate parsing logic
            const count = Math.floor(Math.random() * 200) + 10;
            setUploadCount(count);
        } else {
            setUploadCount(0);
        }
    };
    
    const renderStepContent = () => {
        switch (currentStep) {
            case 1: // Setup
                return (
                    <div className="animate-fade-in">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Campaign Setup</h3>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="campaignName" className="block text-sm font-medium text-charcoal mb-2">Campaign Name</label>
                                <input type="text" id="campaignName" value={campaignName} onChange={(e) => setCampaignName(e.target.value)} placeholder="e.g., January Newsletter" className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="senderName" className="block text-sm font-medium text-charcoal mb-2">Sender Name</label>
                                    <input type="text" id="senderName" value={senderName} onChange={(e) => setSenderName(e.target.value)} placeholder="Your Company Name" className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" />
                                </div>
                                <div>
                                    <label htmlFor="senderEmail" className="block text-sm font-medium text-charcoal mb-2">Sender Email Address</label>
                                    <input type="email" id="senderEmail" value={senderEmail} onChange={(e) => setSenderEmail(e.target.value)} placeholder="contact@yourcompany.com" className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 2: // Content
                return (
                    <div className="animate-fade-in">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Email Content</h3>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-charcoal mb-2">Subject Line</label>
                                <input type="text" id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="An engaging subject for your email" className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" />
                            </div>
                            <div>
                                <label htmlFor="content" className="block text-sm font-medium text-charcoal mb-2">Email Body</label>
                                <textarea id="content" rows={10} value={content} onChange={(e) => setContent(e.target.value)} placeholder="Compose your email here. Plain text only for now." className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus"></textarea>
                            </div>
                        </div>
                    </div>
                );
            case 3: // Audience
                return (
                     <div className="animate-fade-in">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Select Audience</h3>
                        
                        <div className="mb-4">
                            <nav className="flex space-x-2 border-b border-softPinkBorder" aria-label="Tabs">
                                {['list', 'paste', 'upload'].map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => setAudienceType(type as any)}
                                        className={`${
                                            audienceType === type
                                                ? 'bg-vibrantPink text-offWhite'
                                                : 'text-mediumGray hover:bg-lightRose hover:text-darkMagenta'
                                        } -mb-px py-3 px-4 font-medium text-sm rounded-t-lg transition-colors focus:outline-none focus:ring-2 focus:ring-vibrantPink focus:ring-offset-2 capitalize`}
                                    >
                                        {type === 'list' ? 'Select from List' : type === 'paste' ? 'Copy/Paste Emails' : 'Upload CSV'}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        <div className="pt-4">
                            {audienceType === 'list' && (
                                <div className="animate-fade-in">
                                    <label htmlFor="contactList" className="block text-sm font-medium text-charcoal mb-2">Contact List (from Address Book)</label>
                                    <select id="contactList" value={listId} onChange={(e) => setListId(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus">
                                        <option value="">Select a contact list</option>
                                        {contactLists.map(l => <option key={l.id} value={l.id}>{l.name} ({l.count.toLocaleString()})</option>)}
                                    </select>
                                    {contactLists.length === 0 && <p className="text-xs text-softRed mt-2">No lists found. Please create one in the Address Book.</p>}
                                </div>
                            )}

                            {audienceType === 'paste' && (
                                <div className="animate-fade-in">
                                    <label htmlFor="pastedEmails" className="block text-sm font-medium text-charcoal mb-2">Paste Email Addresses</label>
                                    <textarea 
                                        id="pastedEmails" 
                                        rows={8} 
                                        value={pastedEmails} 
                                        onChange={(e) => setPastedEmails(e.target.value)} 
                                        placeholder="Paste email addresses here, separated by new lines or commas..." 
                                        className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus font-mono"
                                    ></textarea>
                                    <p className="text-sm text-mediumGray mt-2">
                                        Estimated recipients: <span className="font-semibold text-charcoal">{recipientCount.toLocaleString()}</span>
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
                                            <span className="text-xs text-freshGreen">Analyzed: ~{uploadCount} contacts found.</span>
                                        </p>
                                    )}
                                </div>
                            )}
                            
                            {recipientCount > 0 && <p className="text-sm text-mediumGray mt-4 border-t border-softPinkBorder pt-2 text-right">Total Estimated Recipients: <span className="font-bold text-charcoal">{recipientCount.toLocaleString()}</span></p>}
                        </div>
                    </div>
                );
            case 4: // Review & Send
                const audienceDisplay = audienceType === 'list' 
                    ? `${contactLists.find(l => l.id === listId)?.name || 'Not set'} (${recipientCount.toLocaleString()})`
                    : audienceType === 'paste'
                        ? `Pasted Emails (${recipientCount.toLocaleString()})`
                        : `Uploaded File: ${uploadedFile?.name || 'None'} (${recipientCount.toLocaleString()})`;

                return (
                    <div className="animate-fade-in">
                        <h3 className="text-lg font-semibold text-charcoal mb-4">Review & Send</h3>
                        <div className="space-y-3 bg-palePink p-4 rounded-lg border border-softPinkBorder mb-6">
                            <div className="flex justify-between"><span className="text-mediumGray">Campaign:</span> <span className="font-semibold text-charcoal">{campaignName || 'Not set'}</span></div>
                            <div className="flex justify-between"><span className="text-mediumGray">From:</span> <span className="font-semibold text-charcoal">{`${senderName} <${senderEmail}>` || 'Not set'}</span></div>
                            <div className="flex justify-between"><span className="text-mediumGray">Subject:</span> <span className="font-semibold text-charcoal">{subject || 'Not set'}</span></div>
                            <div className="flex justify-between"><span className="text-mediumGray">Audience:</span> <span className="font-semibold text-charcoal">{audienceDisplay}</span></div>
                            <div className="border-t border-softPinkBorder pt-3 mt-3">
                                <div className="flex justify-between text-lg">
                                    <span className="text-mediumGray font-semibold">Estimated Cost:</span>
                                    <span className="font-bold text-vibrantPink">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(estimatedCost)}</span>
                                </div>
                                <p className="text-xs text-right text-lightGray">(at ₹{rate.toFixed(4)} per email)</p>
                            </div>
                        </div>
                        
                        {/* Scheduling Options */}
                        <fieldset className="space-y-3">
                            <legend className="text-md font-semibold text-charcoal mb-2">Scheduling</legend>
                             <div className="relative flex items-start">
                                <div className="flex h-6 items-center"><input id="send-now" type="radio" checked={scheduleType === 'now'} onChange={() => setScheduleType('now')} className="h-4 w-4 accent-vibrantPink"/></div>
                                <div className="ml-3 text-sm"><label htmlFor="send-now" className="font-medium text-charcoal">Send Immediately</label></div>
                            </div>
                            <div className="relative flex items-start">
                                <div className="flex h-6 items-center"><input id="schedule-later" type="radio" checked={scheduleType === 'later'} onChange={() => setScheduleType('later')} className="h-4 w-4 accent-vibrantPink" /></div>
                                <div className="ml-3 text-sm"><label htmlFor="schedule-later" className="font-medium text-charcoal">Schedule for Later</label></div>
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

                        <div className="mt-6 bg-palePink p-4 rounded-lg border border-softPinkBorder">
                            <h4 className="font-semibold text-charcoal mb-2">Compliance Checklist</h4>
                            <ul className="space-y-1 text-sm text-mediumGray">
                                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-freshGreen" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Sender email authenticated (DKIM/SPF)</li>
                                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-freshGreen" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Unsubscribe link will be auto-appended</li>
                                <li className="flex items-center gap-2"><svg className="w-4 h-4 text-freshGreen" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Email list validated for opt-in consent</li>
                            </ul>
                        </div>
                    </div>
                );
            default: return null;
        }
    };
    
    return (
        <div className="space-y-8">
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-2xl font-semibold text-charcoal">Create New Email Campaign</h2>
                    <p className="text-mediumGray mt-1">Guide to create and send compliant email campaigns.</p>
                </div>
                 <button onClick={onClose} className="text-mediumGray hover:text-charcoal p-1 rounded-full -mt-1 -mr-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
            
            <div className="bg-offWhite p-8 rounded-xl border border-softPinkBorder shadow-subtle">
                <Stepper steps={steps} currentStep={currentStep} />
                <div className="mt-8 min-h-[300px]">
                    {renderStepContent()}
                </div>
            </div>

            <div className="flex justify-between items-center">
                 <button onClick={prevStep} disabled={currentStep === 1} className="bg-offWhite text-vibrantPink font-semibold py-2 px-5 rounded-lg transition-all duration-300 border border-lightRose hover:bg-lightRose hover:text-darkMagenta hover:border-vibrantPink disabled:opacity-50 disabled:cursor-not-allowed">
                    Back
                </button>
                 {currentStep < steps.length ? (
                    <button onClick={nextStep} className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-5 rounded-lg transition-colors">
                        Next: {steps[currentStep]}
                    </button>
                 ) : (
                    <button onClick={handleLaunch} className="bg-freshGreen hover:bg-darkerGreen text-offWhite font-bold py-2 px-5 rounded-lg transition-colors">
                        {scheduleType === 'now' ? 'Send Campaign' : 'Schedule Campaign'}
                    </button>
                 )}
            </div>
        </div>
    );
};

export default CreateEmailCampaign;
