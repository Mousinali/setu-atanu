
import React, { useState, useMemo, useEffect } from 'react';
import Stepper from '../Stepper';
import { useAccount } from '../../contexts/AccountContext';
import { useAuth } from '../../contexts/AuthContext';
import { Channel, ContactList } from '../../types';
import { getContactLists } from '../../services/contactService';

interface CreateVoiceCampaignProps {
  onClose: () => void;
}

const steps = ['Setup', 'Audio & IVR', 'Audience', 'Schedule & Retry'];

const audienceTabs = [
    { id: 'list', name: 'Select from List', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg> },
    { id: 'paste', name: 'Copy/Paste Numbers', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg> },
    { id: 'upload', name: 'Upload CSV', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg> },
];

const CreateVoiceCampaign: React.FC<CreateVoiceCampaignProps> = ({ onClose }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const { currentUser } = useAuth();
    const { getRateForUser } = useAccount();
    const [contactLists, setContactLists] = useState<ContactList[]>([]);

    // --- State: Setup ---
    const [campaignName, setCampaignName] = useState('');
    const [callerId, setCallerId] = useState('');
    
    // --- State: Audio ---
    const [audioType, setAudioType] = useState<'tts' | 'upload'>('tts');
    const [ttsText, setTtsText] = useState('');
    const [ttsLanguage, setTtsLanguage] = useState('en-IN');
    const [ttsVoice, setTtsVoice] = useState('female');
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [isIvrEnabled, setIsIvrEnabled] = useState(false);
    const [ivrKey1Action, setIvrKey1Action] = useState('');
    const [ivrKey2Action, setIvrKey2Action] = useState('');

    // --- State: Audience ---
    const [audienceType, setAudienceType] = useState<'list' | 'paste' | 'upload'>('list');
    const [selectedList, setSelectedList] = useState('');
    const [pastedNumbers, setPastedNumbers] = useState('');
    const [csvFile, setCsvFile] = useState<File | null>(null);
    const [uploadCount, setUploadCount] = useState(0);
    const [isDndScrubbingEnabled, setIsDndScrubbingEnabled] = useState(true);

    // --- State: Schedule & Retry ---
    const [scheduleType, setScheduleType] = useState<'now' | 'later'>('now');
    const [scheduleDate, setScheduleDate] = useState(new Date().toISOString().split('T')[0]);
    const [scheduleTime, setScheduleTime] = useState(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
    const [retryAttempts, setRetryAttempts] = useState(1);
    const [retryInterval, setRetryInterval] = useState(30); // minutes

    useEffect(() => {
        setContactLists(getContactLists());
    }, []);

    const nextStep = () => setCurrentStep(prev => prev + 1);
    const prevStep = () => setCurrentStep(prev => prev - 1);

    const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        setCsvFile(file);
        if (file) {
            // Simulate parsing logic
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

    const { rate, estimatedCost } = useMemo(() => {
        if (!currentUser) return { rate: 0, estimatedCost: 0 };
        const userRate = getRateForUser(currentUser.id, Channel.Voice);
        return { rate: userRate, estimatedCost: recipientCount * userRate }; 
    }, [currentUser, recipientCount, getRateForUser]);

    const handleLaunch = () => {
        alert('Voice Campaign Launched Successfully!');
        onClose();
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1: // Setup
                return (
                    <div className="animate-fade-in max-w-2xl mx-auto space-y-6">
                        <h3 className="text-lg font-bold text-charcoal">Step 1: Campaign Setup</h3>
                        <div>
                            <label className="block text-sm font-bold text-charcoal mb-2">Campaign Name</label>
                            <input value={campaignName} onChange={e => setCampaignName(e.target.value)} placeholder="e.g., Payment Reminder Jan" className="w-full bg-white border border-softPinkBorder rounded-lg p-2.5 outline-none focus:border-vibrantPink text-gray-900" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-charcoal mb-2">Caller ID (140-Series / Landline)</label>
                            <select value={callerId} onChange={e => setCallerId(e.target.value)} className="w-full bg-white border border-softPinkBorder rounded-lg p-2.5 outline-none focus:border-vibrantPink text-gray-900">
                                <option value="">Select Caller ID</option>
                                <option value="140999001">140-999-001 (Promotional)</option>
                                <option value="0224567890">022-4567-890 (Transactional)</option>
                            </select>
                            <p className="text-xs text-gray-600 mt-1 font-medium">Caller ID must be registered with the telecom operator.</p>
                        </div>
                    </div>
                );
            case 2: // Audio & IVR
                return (
                    <div className="animate-fade-in max-w-2xl mx-auto space-y-8">
                        <h3 className="text-lg font-bold text-charcoal">Step 2: Audio Configuration</h3>
                        
                        <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                            <div className="flex gap-4 mb-4 border-b border-gray-200 pb-2">
                                <button onClick={() => setAudioType('tts')} className={`text-sm font-bold pb-2 border-b-2 transition-colors ${audioType === 'tts' ? 'border-vibrantPink text-vibrantPink' : 'border-transparent text-gray-500 hover:text-charcoal'}`}>Text-to-Speech (TTS)</button>
                                <button onClick={() => setAudioType('upload')} className={`text-sm font-bold pb-2 border-b-2 transition-colors ${audioType === 'upload' ? 'border-vibrantPink text-vibrantPink' : 'border-transparent text-gray-500 hover:text-charcoal'}`}>Upload Audio</button>
                            </div>

                            {audioType === 'tts' ? (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-800 uppercase mb-1">Message Text</label>
                                        <textarea 
                                            value={ttsText} 
                                            onChange={e => setTtsText(e.target.value)} 
                                            rows={4} 
                                            className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:border-vibrantPink outline-none text-gray-900 bg-white" 
                                            placeholder="Hello, this is a reminder for your upcoming appointment..."
                                        ></textarea>
                                        <div className="flex justify-between mt-1 text-xs text-gray-600 font-medium">
                                            <span>Supports dynamic variables like {'{{name}}'}</span>
                                            <span>{ttsText.length} chars</span>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-gray-800 uppercase mb-1">Language / Accent</label>
                                            <select value={ttsLanguage} onChange={e => setTtsLanguage(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm text-gray-900 bg-white">
                                                <option value="en-IN">English (India)</option>
                                                <option value="hi-IN">Hindi (India)</option>
                                                <option value="en-US">English (US)</option>
                                                <option value="ta-IN">Tamil (India)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-800 uppercase mb-1">Voice Gender</label>
                                            <select value={ttsVoice} onChange={e => setTtsVoice(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm text-gray-900 bg-white">
                                                <option value="female">Female (Priya)</option>
                                                <option value="male">Male (Rahul)</option>
                                            </select>
                                        </div>
                                    </div>
                                    <button className="flex items-center gap-2 text-sm font-bold text-vibrantPink hover:underline">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        Preview Audio
                                    </button>
                                </div>
                            ) : (
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50 hover:bg-white transition-colors">
                                    <p className="text-sm font-semibold text-gray-700 mb-2">Upload pre-recorded audio file (MP3/WAV)</p>
                                    <input type="file" onChange={e => setAudioFile(e.target.files?.[0] || null)} className="text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-vibrantPink file:text-white hover:file:bg-darkMagenta cursor-pointer"/>
                                </div>
                            )}
                        </div>

                        <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h4 className="font-bold text-charcoal">Enable IVR / DTMF Input</h4>
                                    <p className="text-xs text-gray-600 font-medium">Capture user keypresses (e.g., Press 1 to confirm).</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" checked={isIvrEnabled} onChange={e => setIsIvrEnabled(e.target.checked)} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-vibrantPink"></div>
                                </label>
                            </div>

                            {isIvrEnabled && (
                                <div className="space-y-4 animate-fade-in bg-softCream p-5 rounded-lg border border-dashed border-lightRose">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-charcoal mb-1">Key Press '1' Action</label>
                                            <select value={ivrKey1Action} onChange={e => setIvrKey1Action(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white text-gray-900 font-medium">
                                                <option value="">No Action</option>
                                                <option value="connect_agent">Connect to Agent</option>
                                                <option value="mark_interested">Mark as Interested</option>
                                                <option value="play_message">Play Thank You Message</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-charcoal mb-1">Key Press '2' Action</label>
                                            <select value={ivrKey2Action} onChange={e => setIvrKey2Action(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white text-gray-900 font-medium">
                                                <option value="">No Action</option>
                                                <option value="mark_not_interested">Mark Not Interested</option>
                                                <option value="dnd">Add to DND</option>
                                                <option value="repeat">Repeat Message</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                );
            case 3: // Audience
                const pastedNumbersCount = pastedNumbers.split('\n').map(n => n.trim()).filter(n => n.length > 0).length;
                return (
                    <div className="animate-fade-in max-w-2xl mx-auto space-y-6">
                        <h3 className="text-lg font-bold text-charcoal">Step 3: Select Audience</h3>
                        
                        {/* Audience Tabs */}
                        <div className="mb-4">
                            <nav className="flex space-x-2 border-b border-softPinkBorder" aria-label="Tabs">
                                {audienceTabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setAudienceType(tab.id as any)}
                                        className={`${
                                            audienceType === tab.id
                                                ? 'bg-vibrantPink text-offWhite border-vibrantPink'
                                                : 'text-mediumGray hover:bg-lightRose hover:text-darkMagenta border-transparent'
                                        } flex items-center gap-2 border-b-2 py-3 px-4 font-medium text-sm rounded-t-lg transition-colors focus:outline-none`}
                                    >
                                        {tab.icon}
                                        {tab.name}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        <div className="space-y-4">
                            {audienceType === 'list' && (
                                <div className="animate-fade-in">
                                    <label htmlFor="contactList" className="block text-sm font-medium text-charcoal mb-2">Contact List (from Address Book)</label>
                                    <select 
                                        id="contactList" 
                                        value={selectedList} 
                                        onChange={e => setSelectedList(e.target.value)} 
                                        className="w-full bg-white border border-softPinkBorder rounded-lg p-2.5 text-gray-900 font-medium"
                                    >
                                        <option value="">Select Contact List</option>
                                        {contactLists.map(l => <option key={l.id} value={l.id}>{l.name} ({l.count.toLocaleString()})</option>)}
                                    </select>
                                </div>
                            )}

                            {audienceType === 'paste' && (
                                <div className="animate-fade-in">
                                    <label htmlFor="pastedNumbers" className="block text-sm font-medium text-charcoal mb-2">Paste Mobile Numbers</label>
                                    <textarea 
                                        id="pastedNumbers" 
                                        rows={8} 
                                        value={pastedNumbers} 
                                        onChange={(e) => setPastedNumbers(e.target.value)} 
                                        placeholder="Paste one mobile number per line (e.g., +919876543210)." 
                                        className="w-full bg-white border border-softPinkBorder text-gray-900 rounded-lg p-2.5 font-mono text-sm focus:border-vibrantPink outline-none"
                                    ></textarea>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Estimated recipients: <span className="font-bold text-charcoal">{pastedNumbersCount.toLocaleString()}</span>
                                    </p>
                                </div>
                            )}

                            {audienceType === 'upload' && (
                                <div className="animate-fade-in">
                                    <div className="flex justify-between items-center mb-2">
                                        <label htmlFor="csvUpload" className="block text-sm font-medium text-charcoal">Upload CSV File</label>
                                        <a href="#" className="text-xs text-vibrantPink hover:underline">Download Sample CSV</a>
                                    </div>
                                    <div className="mt-2 flex justify-center rounded-lg border border-dashed border-softPinkBorder px-6 py-10 bg-softCream">
                                        <div className="text-center">
                                            <svg className="mx-auto h-12 w-12 text-lightRose" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625a1.875 1.875 0 00-1.875 1.875v17.25a1.875 1.875 0 001.875 1.875h12.75a1.875 1.875 0 001.875-1.875V10.5M8.25 9.75h2.25M8.25 12h5.25m-5.25 2.25h3" />
                                            </svg>
                                            <div className="mt-4 flex text-sm leading-6 text-gray-600">
                                                <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-semibold text-vibrantPink focus-within:outline-none focus-within:ring-2 focus-within:ring-vibrantPink focus-within:ring-offset-2 hover:text-darkMagenta">
                                                    <span>{csvFile ? 'Replace file' : 'Upload a file'}</span>
                                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".csv" onChange={handleCsvUpload} />
                                                </label>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs leading-5 text-gray-500">CSV up to 10MB</p>
                                        </div>
                                    </div>
                                    {csvFile && (
                                        <p className="text-sm text-gray-700 mt-3 text-center">
                                            Selected file: <span className="font-bold text-charcoal">{csvFile.name}</span>
                                            <br />
                                            <span className="text-xs text-freshGreen font-medium">Analyzed: {uploadCount} contacts found.</span>
                                        </p>
                                    )}
                                </div>
                            )}
                            
                            <div className="flex items-center gap-3 p-4 bg-palePink rounded-lg border border-softPinkBorder">
                                <input type="checkbox" checked={isDndScrubbingEnabled} onChange={e => setIsDndScrubbingEnabled(e.target.checked)} className="h-5 w-5 accent-vibrantPink" />
                                <div>
                                    <p className="text-sm font-bold text-charcoal">Enable NDNC/DND Scrubbing</p>
                                    <p className="text-xs text-gray-700 font-medium">Automatically skip numbers registered in the National Do Not Call registry to avoid penalties.</p>
                                </div>
                            </div>
                            
                            {recipientCount > 0 && <p className="text-center text-sm font-bold text-vibrantPink">Total Recipients: {recipientCount.toLocaleString()}</p>}
                        </div>
                    </div>
                );
            case 4: // Schedule & Retry
                return (
                    <div className="animate-fade-in max-w-2xl mx-auto space-y-8">
                        <h3 className="text-lg font-bold text-charcoal">Step 4: Scheduling & Retry Rules</h3>
                        
                        <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm space-y-4">
                            <h4 className="font-bold text-charcoal text-sm uppercase">Launch Time</h4>
                            <div className="flex gap-4">
                                <button onClick={() => setScheduleType('now')} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${scheduleType === 'now' ? 'bg-vibrantPink text-white' : 'bg-offWhite text-gray-700 hover:bg-gray-100'}`}>Send Now</button>
                                <button onClick={() => setScheduleType('later')} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${scheduleType === 'later' ? 'bg-vibrantPink text-white' : 'bg-offWhite text-gray-700 hover:bg-gray-100'}`}>Schedule Later</button>
                            </div>
                            {scheduleType === 'later' && (
                                <div className="flex gap-4 animate-fade-in">
                                    <div className="flex-1">
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Date</label>
                                        <input 
                                            type="date" 
                                            value={scheduleDate} 
                                            onChange={e => setScheduleDate(e.target.value)} 
                                            min={new Date().toISOString().split('T')[0]} 
                                            onClick={(e) => { try { e.currentTarget.showPicker() } catch(err) { console.log('showPicker not supported') } }}
                                            className="w-full border border-gray-300 rounded-lg p-3 text-sm text-gray-900 bg-white cursor-pointer focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink" 
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Time</label>
                                        <input 
                                            type="time" 
                                            value={scheduleTime} 
                                            onChange={e => setScheduleTime(e.target.value)} 
                                            onClick={(e) => { try { e.currentTarget.showPicker() } catch(err) { console.log('showPicker not supported') } }}
                                            className="w-full border border-gray-300 rounded-lg p-3 text-sm text-gray-900 bg-white cursor-pointer focus:border-vibrantPink focus:ring-1 focus:ring-vibrantPink" 
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="bg-white p-6 rounded-xl border border-softPinkBorder shadow-sm space-y-4">
                            <h4 className="font-bold text-charcoal text-sm uppercase">Intelligent Retry Logic</h4>
                            <p className="text-xs text-gray-600 font-medium mb-2">Automatically retry calls if the user doesn't answer (No Answer / Busy / Network Error).</p>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-800 mb-1">Max Retry Attempts</label>
                                    <select value={retryAttempts} onChange={e => setRetryAttempts(Number(e.target.value))} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm text-gray-900 bg-white">
                                        <option value={0}>No Retry</option>
                                        <option value={1}>1 Retry</option>
                                        <option value={2}>2 Retries</option>
                                        <option value={3}>3 Retries</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-800 mb-1">Delay Between Retries</label>
                                    <select value={retryInterval} onChange={e => setRetryInterval(Number(e.target.value))} className="w-full border border-gray-300 rounded-lg p-2.5 text-sm text-gray-900 bg-white">
                                        <option value={15}>15 Minutes</option>
                                        <option value={30}>30 Minutes</option>
                                        <option value={60}>1 Hour</option>
                                        <option value={120}>2 Hours</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder text-right">
                            <span className="text-sm text-gray-700 font-semibold mr-2">Est. Cost:</span>
                            <span className="text-xl font-bold text-charcoal">₹{estimatedCost.toFixed(2)}</span>
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle min-h-[500px] flex flex-col">
            <Stepper steps={steps} currentStep={currentStep} />
            <div className="flex-grow mt-8 mb-8">
                {renderStepContent()}
            </div>
            <div className="flex justify-between border-t border-softPinkBorder pt-4">
                <button onClick={prevStep} disabled={currentStep === 1} className="px-6 py-2 rounded-lg font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-50">Back</button>
                {currentStep < steps.length ? (
                    <button onClick={nextStep} className="px-6 py-2 rounded-lg font-bold text-white bg-vibrantPink hover:bg-darkMagenta">Next Step</button>
                ) : (
                    <button onClick={handleLaunch} className="px-6 py-2 rounded-lg font-bold text-white bg-freshGreen hover:bg-darkerGreen">Launch Campaign</button>
                )}
            </div>
        </div>
    );
};

export default CreateVoiceCampaign;
