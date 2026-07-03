
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { WhatsAppTemplateCategory, Template, WhatsAppTemplateComponent, WhatsAppTemplateButton, Channel } from '../../../types';

interface CreateWhatsAppTemplateWizardProps {
    onBack: () => void;
    onSuccess: (template: Template) => void;
}

const STEPS = ['Basic Info', 'Header', 'Body', 'Footer & Buttons', 'Preview'];

// Comprehensive Language List (Tier 1 & Tier 2)
const LANGUAGES = [
    // Tier 1 (Primary)
    { code: 'en', name: 'English (en)', region: 'Tier 1' },
    { code: 'en_US', name: 'English (US) (en_US)', region: 'Tier 1' },
    { code: 'en_GB', name: 'English (UK) (en_GB)', region: 'Tier 1' },
    { code: 'hi', name: 'Hindi (hi)', region: 'Tier 1' },
    { code: 'ta', name: 'Tamil (ta)', region: 'Tier 1' },
    { code: 'te', name: 'Telugu (te)', region: 'Tier 1' },
    { code: 'bn', name: 'Bengali (bn)', region: 'Tier 1' },
    { code: 'mr', name: 'Marathi (mr)', region: 'Tier 1' },
    { code: 'gu', name: 'Gujarati (gu)', region: 'Tier 1' },
    { code: 'kn', name: 'Kannada (kn)', region: 'Tier 1' },
    { code: 'ml', name: 'Malayalam (ml)', region: 'Tier 1' },
    { code: 'pa', name: 'Punjabi (pa)', region: 'Tier 1' },
    { code: 'or', name: 'Odia (or)', region: 'Tier 1' },
    { code: 'as', name: 'Assamese (as)', region: 'Tier 1' },
    
    // Tier 2 (Secondary)
    { code: 'es', name: 'Spanish (es)', region: 'Tier 2' },
    { code: 'es_ES', name: 'Spanish (Spain) (es_ES)', region: 'Tier 2' },
    { code: 'es_MX', name: 'Spanish (Mexico) (es_MX)', region: 'Tier 2' },
    { code: 'pt_BR', name: 'Portuguese (Brazil) (pt_BR)', region: 'Tier 2' },
    { code: 'pt_PT', name: 'Portuguese (Portugal) (pt_PT)', region: 'Tier 2' },
    { code: 'fr', name: 'French (fr)', region: 'Tier 2' },
    { code: 'de', name: 'German (de)', region: 'Tier 2' },
    { code: 'it', name: 'Italian (it)', region: 'Tier 2' },
    { code: 'ru', name: 'Russian (ru)', region: 'Tier 2' },
    { code: 'ar', name: 'Arabic (ar)', region: 'Tier 2' },
    { code: 'zh_CN', name: 'Chinese (Simplified) (zh_CN)', region: 'Tier 2' },
    { code: 'zh_TW', name: 'Chinese (Traditional) (zh_TW)', region: 'Tier 2' },
    { code: 'ja', name: 'Japanese (ja)', region: 'Tier 2' },
    { code: 'ko', name: 'Korean (ko)', region: 'Tier 2' },
    { code: 'id', name: 'Indonesian (id)', region: 'Tier 2' },
    { code: 'ms', name: 'Malay (ms)', region: 'Tier 2' },
    { code: 'th', name: 'Thai (th)', region: 'Tier 2' },
    { code: 'vi', name: 'Vietnamese (vi)', region: 'Tier 2' },
    { code: 'tr', name: 'Turkish (tr)', region: 'Tier 2' },
    { code: 'nl', name: 'Dutch (nl)', region: 'Tier 2' },
    { code: 'pl', name: 'Polish (pl)', region: 'Tier 2' },
    { code: 'sv', name: 'Swedish (sv)', region: 'Tier 2' },
    { code: 'da', name: 'Danish (da)', region: 'Tier 2' },
    { code: 'fi', name: 'Finnish (fi)', region: 'Tier 2' },
    { code: 'no', name: 'Norwegian (no)', region: 'Tier 2' },
    { code: 'cs', name: 'Czech (cs)', region: 'Tier 2' },
    { code: 'ro', name: 'Romanian (ro)', region: 'Tier 2' },
    { code: 'hu', name: 'Hungarian (hu)', region: 'Tier 2' },
    { code: 'el', name: 'Greek (el)', region: 'Tier 2' },
    { code: 'he', name: 'Hebrew (he)', region: 'Tier 2' },
    { code: 'fa', name: 'Persian (fa)', region: 'Tier 2' },
    { code: 'ur', name: 'Urdu (ur)', region: 'Tier 2' },
    { code: 'sw', name: 'Swahili (sw)', region: 'Tier 2' },
    { code: 'fil', name: 'Filipino (fil)', region: 'Tier 2' },
    { code: 'af', name: 'Afrikaans (af)', region: 'Tier 2' },
];

const CreateWhatsAppTemplateWizard: React.FC<CreateWhatsAppTemplateWizardProps> = ({ onBack, onSuccess }) => {
    const [currentStep, setCurrentStep] = useState(1);
    
    // Form State
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState<string | null>(null);
    const [category, setCategory] = useState<WhatsAppTemplateCategory>('MARKETING');
    const [language, setLanguage] = useState('en');
    const [allowCategoryChange, setAllowCategoryChange] = useState(true);
    
    // Language Search State
    const [languageSearch, setLanguageSearch] = useState('');
    const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
    const languageDropdownRef = useRef<HTMLDivElement>(null);

    // Header
    const [headerType, setHeaderType] = useState<'NONE' | 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT'>('NONE');
    const [headerText, setHeaderText] = useState('');
    const [headerMediaFile, setHeaderMediaFile] = useState<File | null>(null);
    
    // Body
    const [bodyText, setBodyText] = useState('');
    const [variables, setVariables] = useState<string[]>([]);
    const [variableSamples, setVariableSamples] = useState<string[]>([]);
    
    // Footer
    const [footerText, setFooterText] = useState('');
    
    // Buttons
    const [buttonType, setButtonType] = useState<'NONE' | 'QUICK_REPLY' | 'CALL_TO_ACTION' | 'COPY_CODE'>('NONE');
    const [buttons, setButtons] = useState<WhatsAppTemplateButton[]>([]);

    // Validation Errors
    const [errors, setErrors] = useState<string[]>([]);

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target as Node)) {
                setIsLanguageDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Detect variables in body
    useEffect(() => {
        const matches = bodyText.match(/{{(\d+)}}/g);
        if (matches) {
            const vars = matches.map((m: string) => m.replace(/{{|}}/g, ''));
            // Deduplicate and sort
            const uniqueVars = (Array.from(new Set(vars)) as string[]).sort((a, b) => parseInt(a) - parseInt(b));
            setVariables(uniqueVars);
            
            // Adjust samples array size
            setVariableSamples(prev => {
                const newSamples = [...prev];
                // Ensure we have enough sample slots
                const maxVarIndex = Math.max(...uniqueVars.map(v => parseInt(v)), 0);
                if (newSamples.length < maxVarIndex) {
                    for (let i = newSamples.length; i < maxVarIndex; i++) {
                        newSamples.push('');
                    }
                }
                return newSamples;
            });
        } else {
            setVariables([]);
        }
    }, [bodyText]);

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let input = e.target.value.toLowerCase();
        input = input.replace(/\s+/g, '_'); // Replace spaces with underscores
        input = input.replace(/[^a-z0-9_]/g, ''); // Remove non-alphanumeric except underscore
        
        if (input.length > 512) input = input.substring(0, 512);

        setName(input);

        if (input.length === 0) {
            setNameError('Template name is required');
        } else if (/^[0-9]/.test(input)) {
            setNameError('Cannot start with a number');
        } else if (input.length < 3) {
            setNameError('Must be at least 3 characters');
        } else {
            setNameError(null);
        }
    };

    const handleNext = () => {
        if (validateStep(currentStep)) {
            setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
        }
    };
    
    const handleBackStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };

    const validateStep = (step: number): boolean => {
        const newErrors: string[] = [];
        
        if (step === 1) {
            if (!name) newErrors.push('Template name is required.');
            if (nameError) newErrors.push(nameError);
            if (!category) newErrors.push('Category is required.');
            if (!language) newErrors.push('Language is required.');
        }
        
        if (step === 2) {
            if (headerType === 'TEXT' && !headerText) newErrors.push('Header text is required.');
            if (['IMAGE', 'VIDEO', 'DOCUMENT'].includes(headerType) && !headerMediaFile) newErrors.push('Media sample is required for approval.');
        }
        
        if (step === 3) {
            if (!bodyText) newErrors.push('Body text is required.');
            if (bodyText.length > 1024) newErrors.push('Body text exceeds 1024 characters.');
            
            variables.forEach((v, idx) => {
                if (!variableSamples[parseInt(v) - 1]) newErrors.push(`Sample value for {{${v}}} is required.`);
            });
        }
        
        if (step === 4) {
            if (footerText.length > 60) newErrors.push('Footer text exceeds 60 characters.');
            buttons.forEach((btn, idx) => {
                if (!btn.text) newErrors.push(`Button ${idx + 1} text is required.`);
                if (btn.text.length > 20) newErrors.push(`Button ${idx + 1} text exceeds 20 characters.`);
                if (btn.type === 'URL' && btn.url && !btn.url.startsWith('https://')) newErrors.push(`Button ${idx + 1} URL must start with https://`);
            });
        }
        
        setErrors(newErrors);
        return newErrors.length === 0;
    };

    const handleSubmit = () => {
        if (!validateStep(4)) return; 
        
        const newTemplate: Template = {
            id: `tmpl_${Date.now()}`,
            name,
            channel: Channel.WhatsApp,
            content: bodyText,
            status: 'PENDING',
            createdDate: new Date().toISOString().split('T')[0],
            category,
            language,
            qualityRating: 'UNKNOWN',
            components: [
                ...(headerType !== 'NONE' ? [{ type: 'HEADER', format: headerType, text: headerText } as WhatsAppTemplateComponent] : []),
                { type: 'BODY', text: bodyText, example: { body_text: [variableSamples] } } as WhatsAppTemplateComponent,
                ...(footerText ? [{ type: 'FOOTER', text: footerText } as WhatsAppTemplateComponent] : []),
                ...(buttons.length > 0 ? [{ type: 'BUTTONS', buttons } as WhatsAppTemplateComponent] : []),
            ]
        };
        
        setTimeout(() => {
            onSuccess(newTemplate);
        }, 800);
    };

    // Helper to add buttons
    const addButton = () => {
        if (buttonType === 'QUICK_REPLY' && buttons.length < 3) {
            setButtons([...buttons, { type: 'QUICK_REPLY', text: '' }]);
        } else if (buttonType === 'CALL_TO_ACTION' && buttons.length < 2) {
            setButtons([...buttons, { type: 'URL', text: '', url: '' }]);
        } else if (buttonType === 'COPY_CODE' && buttons.length < 1) {
            setButtons([...buttons, { type: 'COPY_CODE', text: 'Copy Code' }]);
        }
    };

    const updateButton = (index: number, field: keyof WhatsAppTemplateButton, value: string) => {
        const newButtons = [...buttons];
        newButtons[index] = { ...newButtons[index], [field]: value };
        setButtons(newButtons);
    };

    const removeButton = (index: number) => {
        setButtons(buttons.filter((_, i) => i !== index));
    };

    const filteredLanguages = useMemo(() => {
        return LANGUAGES.filter(l => l.name.toLowerCase().includes(languageSearch.toLowerCase()));
    }, [languageSearch]);

    const selectedLanguageName = useMemo(() => {
        return LANGUAGES.find(l => l.code === language)?.name || 'Select Language';
    }, [language]);

    return (
        <div className="flex flex-col lg:flex-row h-full lg:h-[calc(100vh-140px)] gap-6 animate-fade-in">
            {/* Left Panel: Wizard Steps */}
            <div className="flex-1 flex flex-col bg-offWhite rounded-xl border border-softPinkBorder shadow-subtle overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-softPinkBorder bg-white flex justify-between items-center">
                    <h3 className="text-lg font-bold text-charcoal">Create WhatsApp Template</h3>
                    <button onClick={onBack} className="text-mediumGray hover:text-charcoal">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                
                {/* Stepper */}
                <div className="px-6 py-4 bg-softCream border-b border-softPinkBorder">
                     <div className="flex items-center justify-between max-w-2xl mx-auto">
                        {STEPS.map((step, index) => {
                            const stepNumber = index + 1;
                            const isActive = currentStep === stepNumber;
                            const isCompleted = currentStep > stepNumber;
                            return (
                                <div key={step} className="flex items-center relative z-10">
                                    <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold border-2 transition-colors ${isActive ? 'border-vibrantPink bg-vibrantPink text-white shadow-md' : isCompleted ? 'border-freshGreen bg-freshGreen text-white' : 'border-gray-300 bg-white text-gray-400'}`}>
                                        {isCompleted ? '✓' : stepNumber}
                                    </div>
                                    <span className={`absolute top-8 left-1/2 -translate-x-1/2 text-[10px] font-semibold uppercase whitespace-nowrap ${isActive ? 'text-vibrantPink' : 'text-gray-400'}`}>{step}</span>
                                    
                                    {/* Line Connector */}
                                    {index < STEPS.length - 1 && (
                                        <div className={`absolute left-full top-1/2 -translate-y-1/2 w-[calc(100vw/5-32px)] md:w-24 h-0.5 -z-10 ${isCompleted ? 'bg-freshGreen' : 'bg-gray-200'}`}></div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                    <div className="h-6"></div> {/* Spacing for absolute labels */}
                </div>

                {/* Scrollable Content */}
                <div className="flex-grow overflow-y-auto p-6">
                    {errors.length > 0 && (
                        <div className="mb-6 bg-veryLightRed border-l-4 border-softRed p-4 rounded-r-lg">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <svg className="h-5 w-5 text-softRed" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-charcoal">Please fix the following:</h3>
                                    <ul className="mt-1 text-sm text-softRed list-disc list-inside">
                                        {errors.map((err, i) => <li key={i}>{err}</li>)}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 1 && (
                        <div className="space-y-8 animate-fade-in">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-1">Template Name <span className="text-softRed">*</span></label>
                                    <div className="relative">
                                        <input 
                                            type="text" 
                                            value={name} 
                                            onChange={handleNameChange}
                                            className={`w-full border rounded-lg p-2.5 pr-8 text-sm focus:ring-2 outline-none bg-white ${nameError ? 'border-softRed focus:border-softRed focus:ring-softRed/20' : 'border-softPinkBorder focus:border-vibrantPink focus:ring-vibrantPink/20'}`}
                                            placeholder="e.g., order_confirmation_v2"
                                        />
                                        <div className="absolute right-3 top-3">
                                            {name && !nameError ? (
                                                <span className="text-freshGreen">✓</span>
                                            ) : name && nameError ? (
                                                <span className="text-softRed">✕</span>
                                            ) : null}
                                        </div>
                                    </div>
                                    {nameError ? (
                                        <p className="text-xs text-softRed mt-1">{nameError}</p>
                                    ) : (
                                        <p className="text-xs text-mediumGray mt-1">Lowercase letters, numbers, and underscores only.</p>
                                    )}
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-1">Language <span className="text-softRed">*</span></label>
                                    <div className="relative" ref={languageDropdownRef}>
                                        <button 
                                            type="button"
                                            className="w-full border border-softPinkBorder rounded-lg p-2.5 text-sm text-left bg-white focus:ring-2 focus:ring-vibrantPink/20 focus:border-vibrantPink flex justify-between items-center"
                                            onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                                        >
                                            <span className={language ? 'text-charcoal' : 'text-mediumGray'}>{selectedLanguageName}</span>
                                            <svg className="w-4 h-4 text-mediumGray" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        </button>
                                        
                                        {isLanguageDropdownOpen && (
                                            <div className="absolute z-20 w-full mt-1 bg-white border border-softPinkBorder rounded-lg shadow-lg max-h-60 overflow-hidden flex flex-col">
                                                <div className="p-2 border-b border-veryLightPink sticky top-0 bg-white">
                                                    <input 
                                                        type="text" 
                                                        className="w-full p-2 text-sm border border-gray-200 rounded bg-offWhite focus:outline-none focus:border-vibrantPink"
                                                        placeholder="Search languages..."
                                                        value={languageSearch}
                                                        onChange={(e) => setLanguageSearch(e.target.value)}
                                                        autoFocus
                                                    />
                                                </div>
                                                <div className="overflow-y-auto flex-grow">
                                                    {filteredLanguages.map(l => (
                                                        <button
                                                            key={l.code}
                                                            className={`w-full text-left px-4 py-2 text-sm hover:bg-palePink ${language === l.code ? 'bg-softCream text-vibrantPink font-medium' : 'text-charcoal'}`}
                                                            onClick={() => {
                                                                setLanguage(l.code);
                                                                setIsLanguageDropdownOpen(false);
                                                                setLanguageSearch('');
                                                            }}
                                                        >
                                                            {l.name}
                                                        </button>
                                                    ))}
                                                    {filteredLanguages.length === 0 && (
                                                        <div className="p-4 text-center text-sm text-mediumGray">No languages found</div>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-4">Category <span className="text-softRed">*</span></label>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {/* MARKETING */}
                                    <div 
                                        onClick={() => setCategory('MARKETING')}
                                        className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all group hover:shadow-md ${category === 'MARKETING' ? 'border-vibrantPink bg-palePink/30 shadow-sm' : 'border-gray-200 bg-white hover:border-lightRose'}`}
                                    >
                                        {category === 'MARKETING' && <div className="absolute top-2 right-2 text-vibrantPink">✅</div>}
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-xl">📢</span>
                                            <span className="font-bold text-charcoal">MARKETING</span>
                                        </div>
                                        <p className="text-xs text-mediumGray mb-3 h-8">Promotions, offers, product launches, and updates.</p>
                                        <div className="text-xs space-y-1 text-gray-600 border-t border-gray-200 pt-2">
                                            <div className="flex justify-between"><span>Pricing:</span> <span className="font-mono text-vibrantPink">₹0.88/msg</span></div>
                                            <div className="flex justify-between"><span>Opt-in:</span> <span className="font-bold">MANDATORY</span></div>
                                            <div className="flex justify-between"><span>Quality:</span> <span>STRICT</span></div>
                                        </div>
                                    </div>

                                    {/* UTILITY */}
                                    <div 
                                        onClick={() => setCategory('UTILITY')}
                                        className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all group hover:shadow-md ${category === 'UTILITY' ? 'border-brightBlue bg-veryLightBlue/30 shadow-sm' : 'border-gray-200 bg-white hover:border-blue-300'}`}
                                    >
                                        {category === 'UTILITY' && <div className="absolute top-2 right-2 text-brightBlue">✅</div>}
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-xl">🔔</span>
                                            <span className="font-bold text-charcoal">UTILITY</span>
                                        </div>
                                        <p className="text-xs text-mediumGray mb-3 h-8">Order updates, account alerts, transactional info.</p>
                                        <div className="text-xs space-y-1 text-gray-600 border-t border-gray-200 pt-2">
                                            <div className="flex justify-between"><span>Pricing:</span> <span className="font-mono text-brightBlue">₹0.35/msg</span></div>
                                            <div className="flex justify-between"><span>Opt-in:</span> <span className="font-bold">RECOMMENDED</span></div>
                                            <div className="flex justify-between"><span>Quality:</span> <span>MODERATE</span></div>
                                        </div>
                                    </div>

                                    {/* AUTHENTICATION */}
                                    <div 
                                        onClick={() => setCategory('AUTHENTICATION')}
                                        className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all group hover:shadow-md ${category === 'AUTHENTICATION' ? 'border-freshGreen bg-veryLightGreen/30 shadow-sm' : 'border-gray-200 bg-white hover:border-green-300'}`}
                                    >
                                        {category === 'AUTHENTICATION' && <div className="absolute top-2 right-2 text-freshGreen">✅</div>}
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-xl">🔐</span>
                                            <span className="font-bold text-charcoal">AUTHENTICATION</span>
                                        </div>
                                        <p className="text-xs text-mediumGray mb-3 h-8">OTP codes, verification, account security.</p>
                                        <div className="text-xs space-y-1 text-gray-600 border-t border-gray-200 pt-2">
                                            <div className="flex justify-between"><span>Pricing:</span> <span className="font-mono text-freshGreen">FREE</span></div>
                                            <div className="flex justify-between"><span>Opt-in:</span> <span>NOT REQUIRED</span></div>
                                            <div className="flex justify-between"><span>Quality:</span> <span>MINIMAL</span></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-3 p-4 bg-softCream rounded-lg border border-softPinkBorder/50">
                                <input 
                                    type="checkbox" 
                                    id="autoCat"
                                    checked={allowCategoryChange} 
                                    onChange={e => setAllowCategoryChange(e.target.checked)} 
                                    className="mt-1 h-4 w-4 accent-vibrantPink rounded border-gray-300"
                                />
                                <label htmlFor="autoCat" className="text-sm cursor-pointer">
                                    <p className="font-bold text-charcoal">Allow Meta to auto-correct category (Recommended)</p>
                                    <p className="text-mediumGray text-xs mt-0.5">If Meta's review determines a different category is more appropriate, they will change it instead of rejecting the template.</p>
                                </label>
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="space-y-6 animate-fade-in">
                             <label className="block text-sm font-medium text-charcoal mb-2">Header Type (Optional)</label>
                             <div className="flex flex-wrap gap-3 mb-6">
                                {['NONE', 'TEXT', 'IMAGE', 'VIDEO', 'DOCUMENT'].map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setHeaderType(type as any)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${headerType === type ? 'bg-charcoal text-white border-charcoal shadow-sm' : 'bg-white text-mediumGray border-gray-200 hover:border-gray-400'}`}
                                    >
                                        {type}
                                    </button>
                                ))}
                             </div>
                             
                             {headerType === 'TEXT' && (
                                <div>
                                    <label className="block text-sm font-medium text-charcoal mb-1">Header Text</label>
                                    <input 
                                        type="text" 
                                        value={headerText} 
                                        onChange={e => setHeaderText(e.target.value)} 
                                        maxLength={60}
                                        className="w-full border border-softPinkBorder rounded-lg p-2.5 text-sm bg-white focus:ring-vibrantPink focus:border-vibrantPink"
                                        placeholder="e.g., Order Update"
                                    />
                                    <p className="text-right text-xs text-mediumGray mt-1">{headerText.length}/60</p>
                                </div>
                             )}

                             {['IMAGE', 'VIDEO', 'DOCUMENT'].includes(headerType) && (
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50 hover:bg-white transition-colors">
                                    <svg className="mx-auto h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    <p className="mt-2 text-sm text-gray-600 font-medium">Upload sample {headerType.toLowerCase()} for approval</p>
                                    <p className="text-xs text-gray-400 mt-1">Required by Meta for review. Will not be sent to users.</p>
                                    <label className="mt-4 inline-block cursor-pointer">
                                        <span className="bg-white border border-gray-300 rounded-md shadow-sm py-2 px-4 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                            {headerMediaFile ? headerMediaFile.name : 'Select File'}
                                        </span>
                                        <input type="file" className="hidden" onChange={e => setHeaderMediaFile(e.target.files?.[0] || null)} />
                                    </label>
                                </div>
                             )}
                        </div>
                    )}

                    {currentStep === 3 && (
                         <div className="space-y-6 animate-fade-in">
                            <div>
                                <div className="flex justify-between mb-1">
                                    <label className="block text-sm font-medium text-charcoal">Body Text <span className="text-softRed">*</span></label>
                                    <div className="space-x-1">
                                        <button onClick={() => setBodyText(prev => prev + '*bold*')} className="px-2 py-0.5 text-xs bg-gray-100 rounded border hover:bg-gray-200 font-semibold">B</button>
                                        <button onClick={() => setBodyText(prev => prev + '_italic_')} className="px-2 py-0.5 text-xs bg-gray-100 rounded border hover:bg-gray-200 italic">I</button>
                                        <button onClick={() => setBodyText(prev => prev + ' ~strike~ ')} className="px-2 py-0.5 text-xs bg-gray-100 rounded border hover:bg-gray-200 line-through">S</button>
                                        <button onClick={() => setBodyText(prev => prev + ' {{1}} ')} className="px-2 py-0.5 text-xs bg-gray-100 rounded border hover:bg-gray-200 font-mono text-vibrantPink font-bold">{`{{ }}`}</button>
                                    </div>
                                </div>
                                <textarea 
                                    value={bodyText}
                                    onChange={e => setBodyText(e.target.value)}
                                    rows={6}
                                    maxLength={1024}
                                    className="w-full border border-softPinkBorder rounded-lg p-3 text-sm font-mono focus:ring-vibrantPink focus:border-vibrantPink bg-white"
                                    placeholder="Hi {{1}}, your order {{2}} is confirmed..."
                                ></textarea>
                                <div className="flex justify-between mt-1">
                                    <span className="text-xs text-gray-400">Use {'{{1}}'}, {'{{2}}'} etc. for variables.</span>
                                    <span className={`text-xs font-medium ${bodyText.length > 900 ? 'text-softRed' : 'text-mediumGray'}`}>{bodyText.length}/1024</span>
                                </div>
                            </div>
                            
                            {variables.length > 0 && (
                                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                                    <h4 className="text-sm font-bold text-blue-900 mb-1">Sample Values (Mandatory)</h4>
                                    <p className="text-xs text-blue-700 mb-3">Provide examples of what the variables will contain. This helps Meta review your template.</p>
                                    <div className="grid grid-cols-1 gap-3">
                                        {variables.map(v => {
                                            const idx = parseInt(v) - 1;
                                            return (
                                                <div key={v} className="flex items-center gap-3">
                                                    <span className="text-xs font-mono font-bold text-blue-700 w-8 text-right">{"{{"}{v}{"}}"}</span>
                                                    <input 
                                                        type="text" 
                                                        value={variableSamples[idx] || ''}
                                                        onChange={e => {
                                                            const newSamples = [...variableSamples];
                                                            newSamples[idx] = e.target.value;
                                                            setVariableSamples(newSamples);
                                                        }}
                                                        placeholder={`e.g. ${v === '1' ? 'John' : 'Order #123'}`}
                                                        className="flex-grow border border-blue-200 rounded px-3 py-1.5 text-sm bg-white focus:outline-none focus:border-blue-400"
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                         </div>
                    )}

                    {currentStep === 4 && (
                        <div className="space-y-8 animate-fade-in">
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-1">Footer Text (Optional)</label>
                                <input 
                                    type="text" 
                                    value={footerText} 
                                    onChange={e => setFooterText(e.target.value)} 
                                    maxLength={60}
                                    className="w-full border border-softPinkBorder rounded-lg p-2.5 text-sm bg-white focus:ring-vibrantPink focus:border-vibrantPink"
                                    placeholder="e.g., Reply STOP to unsubscribe"
                                />
                                <p className="text-right text-xs text-mediumGray mt-1">{footerText.length}/60</p>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-charcoal mb-3">Buttons (Optional)</label>
                                <div className="flex flex-wrap gap-4 mb-4">
                                    {['NONE', 'QUICK_REPLY', 'CALL_TO_ACTION', 'COPY_CODE'].map(type => (
                                        <label key={type} className="flex items-center cursor-pointer bg-white border border-gray-200 rounded-lg px-3 py-2 hover:bg-gray-50 transition-colors">
                                            <input 
                                                type="radio" 
                                                name="btnType" 
                                                checked={buttonType === type} 
                                                onChange={() => { setButtonType(type as any); setButtons([]); }}
                                                className="h-4 w-4 accent-vibrantPink"
                                            />
                                            <span className="ml-2 text-sm capitalize text-charcoal font-medium">{type.replace(/_/g, ' ').toLowerCase()}</span>
                                        </label>
                                    ))}
                                </div>
                                
                                {buttonType !== 'NONE' && (
                                    <div className="space-y-3 p-4 bg-softCream rounded-lg border border-softPinkBorder">
                                        {buttons.map((btn, idx) => (
                                            <div key={idx} className="flex flex-col gap-2 p-3 bg-white rounded border border-gray-200 shadow-sm">
                                                <div className="flex justify-between">
                                                    <span className="text-xs font-bold text-gray-500 uppercase">Button {idx + 1}</span>
                                                    <button onClick={() => removeButton(idx)} className="text-red-500 text-xs hover:underline font-medium">Remove</button>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    {buttonType === 'CALL_TO_ACTION' && (
                                                        <select 
                                                            value={btn.type} 
                                                            onChange={e => updateButton(idx, 'type', e.target.value)}
                                                            className="border rounded px-3 py-2 text-sm bg-white focus:outline-none focus:border-vibrantPink"
                                                        >
                                                            <option value="URL">Website URL</option>
                                                            <option value="PHONE_NUMBER">Phone Number</option>
                                                        </select>
                                                    )}
                                                    <input 
                                                        type="text" 
                                                        value={btn.text} 
                                                        onChange={e => updateButton(idx, 'text', e.target.value)} 
                                                        placeholder="Button Text (max 20 chars)"
                                                        maxLength={20}
                                                        className="border rounded px-3 py-2 text-sm w-full bg-white focus:outline-none focus:border-vibrantPink"
                                                    />
                                                    {btn.type === 'URL' && (
                                                         <input 
                                                            type="text" 
                                                            value={btn.url} 
                                                            onChange={e => updateButton(idx, 'url', e.target.value)} 
                                                            placeholder="https://example.com"
                                                            className="border rounded px-3 py-2 text-sm w-full sm:col-span-2 bg-white focus:outline-none focus:border-vibrantPink"
                                                        />
                                                    )}
                                                    {btn.type === 'PHONE_NUMBER' && (
                                                         <input 
                                                            type="text" 
                                                            value={btn.phone_number} 
                                                            onChange={e => updateButton(idx, 'phone_number', e.target.value)} 
                                                            placeholder="+91xxxxxxxxxx"
                                                            className="border rounded px-3 py-2 text-sm w-full sm:col-span-2 bg-white focus:outline-none focus:border-vibrantPink"
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                        
                                        <button 
                                            onClick={addButton} 
                                            disabled={
                                                (buttonType === 'QUICK_REPLY' && buttons.length >= 3) || 
                                                (buttonType === 'CALL_TO_ACTION' && buttons.length >= 2) ||
                                                (buttonType === 'COPY_CODE' && buttons.length >= 1)
                                            }
                                            className="w-full py-3 border-2 border-dashed border-lightRose rounded-lg text-vibrantPink text-sm font-semibold hover:bg-palePink hover:border-vibrantPink transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:border-lightRose"
                                        >
                                            + Add Button
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {currentStep === 5 && (
                        <div className="text-center space-y-6 animate-fade-in">
                            <div className="bg-freshGreen/10 p-4 rounded-full inline-flex items-center justify-center text-freshGreen mb-2 ring-4 ring-freshGreen/5">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-charcoal">Ready to Submit?</h3>
                            <p className="text-mediumGray max-w-md mx-auto">
                                Your template <strong>{name}</strong> is ready for review.
                                Meta's AI typically reviews templates within minutes, but it can take up to 24 hours.
                            </p>
                            <div className="text-left bg-palePink/50 p-5 rounded-lg max-w-md mx-auto text-sm space-y-3 border border-softPinkBorder">
                                <div className="flex justify-between border-b border-softPinkBorder/50 pb-2">
                                    <span className="text-mediumGray">Category:</span>
                                    <span className="font-semibold text-charcoal">{category}</span>
                                </div>
                                <div className="flex justify-between border-b border-softPinkBorder/50 pb-2">
                                    <span className="text-mediumGray">Language:</span>
                                    <span className="font-semibold text-charcoal">{selectedLanguageName}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-mediumGray">Components:</span>
                                    <span className="font-semibold text-charcoal text-right">
                                        {headerType !== 'NONE' ? 'Header, ' : ''}Body
                                        {footerText ? ', Footer' : ''}
                                        {buttons.length > 0 ? `, ${buttons.length} Buttons` : ''}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="px-6 py-4 border-t border-softPinkBorder bg-white flex justify-between items-center">
                    <button 
                        onClick={handleBackStep} 
                        disabled={currentStep === 1}
                        className="px-5 py-2 rounded-lg text-sm font-semibold text-mediumGray hover:bg-gray-100 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
                    >
                        Back
                    </button>
                    <div className="flex gap-3">
                        {currentStep === 5 ? (
                            <button 
                                onClick={handleSubmit}
                                className="px-6 py-2 bg-vibrantPink text-white rounded-lg text-sm font-bold hover:bg-darkMagenta shadow-lg shadow-vibrantPink/20 transition-all transform hover:scale-[1.02]"
                            >
                                Submit for Approval
                            </button>
                        ) : (
                            <button 
                                onClick={handleNext}
                                className="px-6 py-2 bg-charcoal text-white rounded-lg text-sm font-bold hover:bg-black shadow-lg transition-all transform hover:scale-[1.02]"
                            >
                                Next Step
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Right Panel: Preview (Hidden on Mobile) */}
            <div className="w-full lg:w-1/3 hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-softCream to-palePink rounded-xl border border-softPinkBorder shadow-inner p-8">
                <div className="relative w-[300px] h-[600px] bg-black rounded-[3rem] border-8 border-black shadow-2xl overflow-hidden ring-4 ring-gray-200">
                    {/* Screen */}
                    <div className="absolute top-0 left-0 w-full h-full bg-[#e5ddd5] flex flex-col">
                         {/* Status Bar */}
                        <div className="h-6 bg-[#075e54] w-full flex items-center justify-end px-4 gap-1 z-10">
                            <div className="w-3 h-3 bg-white/20 rounded-full"></div>
                            <div className="w-3 h-3 bg-white/20 rounded-full"></div>
                        </div>
                        {/* App Header */}
                        <div className="h-14 bg-[#075e54] w-full flex items-center px-4 text-white shadow-sm z-10">
                            <div className="w-8 h-8 rounded-full bg-white/20 mr-3"></div>
                            <div className="text-sm font-semibold">Business Name</div>
                        </div>
                        
                        {/* Chat Area */}
                        <div className="flex-grow p-4 overflow-y-auto bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')]">
                            <div className="bg-white rounded-lg p-1 shadow-sm max-w-[90%] relative">
                                {headerMediaFile ? (
                                    <div className="w-full h-32 bg-gray-200 rounded-t-lg mb-2 flex items-center justify-center text-gray-400 text-xs uppercase font-bold overflow-hidden">
                                        <div className="flex flex-col items-center">
                                            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                            {headerType}
                                        </div>
                                    </div>
                                ) : headerText ? (
                                     <div className="px-2 pt-2 font-bold text-sm text-black mb-1">{headerText}</div>
                                ) : null}
                                
                                <div className="px-2 text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
                                    {bodyText ? bodyText.replace(/{{(\d+)}}/g, (match, p1) => {
                                        const idx = parseInt(p1) - 1;
                                        return variableSamples[idx] || `{{${p1}}}`;
                                    }) : <span className="text-gray-400 italic">Your message will appear here...</span>}
                                </div>
                                
                                {footerText && (
                                    <div className="px-2 py-1 text-[10px] text-gray-400 mt-1 pt-2">
                                        {footerText}
                                    </div>
                                )}
                                
                                {/* Timestamp */}
                                <div className="text-[10px] text-gray-400 text-right px-1 pb-1">10:30 AM</div>
                            </div>

                            {/* Buttons */}
                            {buttons.length > 0 && (
                                <div className="mt-1 space-y-1 max-w-[90%]">
                                    {buttons.map((btn, idx) => (
                                        <div key={idx} className="bg-white rounded text-center py-2.5 text-[#00a884] text-sm font-semibold shadow-sm cursor-pointer hover:bg-gray-50 transition-colors">
                                            {btn.type === 'URL' && '↗ '}
                                            {btn.type === 'PHONE_NUMBER' && '📞 '}
                                            {btn.type === 'COPY_CODE' && '📋 '}
                                            {btn.text || 'Button'}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <p className="mt-6 text-sm text-mediumGray font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-freshGreen animate-pulse"></span>
                    Live Mobile Preview
                </p>
            </div>
        </div>
    );
};

export default CreateWhatsAppTemplateWizard;
