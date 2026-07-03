
import React, { useState } from 'react';

const onboardingSteps = [
    { name: 'Choose a BSP', description: 'Select an official Meta partner.' },
    { name: 'Meta Verification', description: 'Complete your business verification.' },
    { name: 'Connect API', description: 'Input your credentials to activate.' },
];

const bspPartners = [
    { name: 'Twilio', logo: 'https://www.vectorlogo.zone/logos/twilio/twilio-icon.svg' },
    { name: 'Gupshup', logo: 'https://media.licdn.com/dms/image/D4D0BAQG5k_pPZ1A09g/company-logo_200_200/0/1691388705353/gupshup_logo?e=2147483647&v=beta&t=o12BvQ7G-zJ-7W5h8R1w5n2N3m-K4g-Y6l1H3X_fX_Y' },
    { name: '360dialog', logo: 'https://www.360dialog.com/hubfs/360dialog_2022/logos/360dialog_logo_horizontal_blue.svg' },
];

const BspOnboardingPage: React.FC = () => {
    const [apiKey, setApiKey] = useState('');
    const [apiSecret, setApiSecret] = useState('');
    const [connectionStatus, setConnectionStatus] = useState<'Not Connected' | 'Verifying' | 'Connected'>('Not Connected');
    
    const handleConnect = (e: React.FormEvent) => {
        e.preventDefault();
        setConnectionStatus('Verifying');
        setTimeout(() => {
            setConnectionStatus('Connected');
        }, 1500);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                <h3 className="text-xl font-bold text-charcoal mb-2">WhatsApp Business Platform Onboarding</h3>
                <p className="text-mediumGray text-sm mb-6">Follow these steps to connect your WhatsApp Business Account via a Business Solution Provider (BSP).</p>
                
                {/* Stepper */}
                <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {onboardingSteps.map((step, index) => (
                        <li key={step.name} className="flex items-start">
                            <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${index < 2 ? 'bg-vibrantPink text-offWhite' : 'bg-palePink text-vibrantPink'}`}>
                                {index < 2 ? <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> : <span className="font-bold">{index + 1}</span>}
                            </span>
                            <div className="ml-4">
                                <h4 className="text-md font-semibold text-charcoal">{step.name}</h4>
                                <p className="mt-1 text-sm text-mediumGray">{step.description}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <h3 className="text-lg font-semibold text-charcoal mb-4">Recommended BSPs</h3>
                    <div className="space-y-4">
                        {bspPartners.map(partner => (
                            <div key={partner.name} className="flex items-center justify-between p-3 bg-softCream rounded-lg">
                                <img src={partner.logo} alt={`${partner.name} logo`} className="h-8 object-contain" />
                                <a href="#" className="text-sm font-semibold text-vibrantPink hover:underline">Learn More</a>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
                    <h3 className="text-lg font-semibold text-charcoal mb-4">Connect Your Account</h3>
                    <p className="text-sm text-mediumGray mb-4">Once your BSP provides you with API credentials, enter them below.</p>
                    
                    <form onSubmit={handleConnect} className="space-y-4">
                        <div>
                            <label htmlFor="apiKey" className="block text-sm font-medium text-charcoal mb-2">API Key / Account SID</label>
                            <input type="text" id="apiKey" value={apiKey} onChange={e => setApiKey(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                        </div>
                        <div>
                            <label htmlFor="apiSecret" className="block text-sm font-medium text-charcoal mb-2">API Secret / Auth Token</label>
                            <input type="password" id="apiSecret" value={apiSecret} onChange={e => setApiSecret(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                        </div>
                        <div className="flex items-center justify-between pt-2">
                             <div className="flex items-center gap-2 text-sm">
                                <span className={`h-2.5 w-2.5 rounded-full ${connectionStatus === 'Connected' ? 'bg-freshGreen' : 'bg-lightGray'}`}></span>
                                <span className="font-semibold text-mediumGray">Status: <span className={connectionStatus === 'Connected' ? 'text-freshGreen' : 'text-charcoal'}>{connectionStatus}</span></span>
                            </div>
                            <button type="submit" disabled={!apiKey || !apiSecret || connectionStatus === 'Connected'} className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2.5 px-6 rounded-lg transition-colors shadow-subtle hover:shadow-medium disabled:bg-disabledGray disabled:cursor-not-allowed">
                                {connectionStatus === 'Verifying' ? 'Verifying...' : 'Connect'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BspOnboardingPage;
