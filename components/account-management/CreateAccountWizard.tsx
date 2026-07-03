import React, { useState } from 'react';
import { useAccount } from '../../contexts/AccountContext';
import { Role, Product, PricingConfig, Account } from '../../types';
import Stepper from '../Stepper';

interface CreateAccountWizardProps {
  onAccountCreated: () => void;
}

const STEPS = ['Account Type', 'Information', 'Commercial Setup', 'Review & Create'];

const CreateAccountWizard: React.FC<CreateAccountWizardProps> = ({ onAccountCreated }) => {
    const { products, createAccount, currentAccount } = useAccount();
    const [currentStep, setCurrentStep] = useState(1);
    
    // Form state
    const [accountType, setAccountType] = useState<Role.Reseller | Role.ChildAccount | ''>('');
    const [companyInfo, setCompanyInfo] = useState({ companyName: '', email: '', phone: '', address: '' });
    const [taxInfo, setTaxInfo] = useState({ gst: '', pan: '' });
    const [adminInfo, setAdminInfo] = useState({ adminName: '', adminEmail: '' });
    const [commercialInfo, setCommercialInfo] = useState({ initialWallet: '0', topUpLimit: '100000', minBalanceAlert: '5000' });
    const [pricing, setPricing] = useState<Record<string, string>>({});

    const handleNext = () => setCurrentStep(s => s + 1);
    const handleBack = () => setCurrentStep(s => s - 1);

    const handleFormChange = (setter: React.Dispatch<React.SetStateAction<any>>, e: React.ChangeEvent<HTMLInputElement>) => {
        setter(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handlePricingChange = (productId: string, value: string) => {
        setPricing(prev => ({ ...prev, [productId]: value }));
    };

    const handleSubmit = () => {
        const pricingConfigs: PricingConfig[] = Object.entries(pricing)
            .filter(([, rate]) => rate !== '')
            .map(([productId, rate]) => ({
                id: `pc_new_${productId}`,
                productId,
                // FIX: Added 'as string' to resolve "Argument of type 'unknown' is not assignable to parameter of type 'string'" error.
                baseRate: parseFloat(rate as string),
            }));

        const newAccountData: Partial<Account> = {
            role: accountType as Role,
            companyName: companyInfo.companyName,
            email: companyInfo.email,
            phone: companyInfo.phone,
            address: companyInfo.address,
            gst: taxInfo.gst,
            pan: taxInfo.pan,
            adminName: adminInfo.adminName,
            walletBalance: parseFloat(commercialInfo.initialWallet),
            walletLimits: {
                topUp: parseFloat(commercialInfo.topUpLimit),
                minBalanceAlert: parseFloat(commercialInfo.minBalanceAlert),
            },
            autoRecharge: { enabled: false, rechargeAmount: 0, triggerAmount: 0 },
            whiteLabel: { enabled: false },
            pricingConfigs,
        };
        
        createAccount(newAccountData);
        alert(`${accountType} account created successfully!`);
        onAccountCreated();
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1: return (
                <div>
                    <h3 className="text-lg font-semibold text-charcoal mb-4">Choose Account Type</h3>
                    <fieldset className="space-y-4">
                        <div className={`border rounded-lg p-4 cursor-pointer ${accountType === Role.Reseller ? 'border-vibrantPink bg-palePink' : 'border-softPinkBorder'}`} onClick={() => setAccountType(Role.Reseller)}>
                            <label className="flex items-center cursor-pointer">
                                <input type="radio" name="accountType" value={Role.Reseller} checked={accountType === Role.Reseller} onChange={() => {}} className="h-4 w-4 accent-vibrantPink"/>
                                <div className="ml-3">
                                    <p className="font-bold text-charcoal">RESELLER ACCOUNT</p>
                                    <p className="text-sm text-mediumGray">Can manage their own child accounts and define pricing.</p>
                                </div>
                            </label>
                        </div>
                         <div className={`border rounded-lg p-4 cursor-pointer ${accountType === Role.ChildAccount ? 'border-vibrantPink bg-palePink' : 'border-softPinkBorder'}`} onClick={() => setAccountType(Role.ChildAccount)}>
                            <label className="flex items-center cursor-pointer">
                                <input type="radio" name="accountType" value={Role.ChildAccount} checked={accountType === Role.ChildAccount} onChange={() => {}} className="h-4 w-4 accent-vibrantPink"/>
                                <div className="ml-3">
                                    <p className="font-bold text-charcoal">DIRECT CHILD ACCOUNT (End Customer)</p>
                                    <p className="text-sm text-mediumGray">A direct customer who cannot create their own child accounts.</p>
                                </div>
                            </label>
                        </div>
                    </fieldset>
                </div>
            );
            case 2: return (
                <div>
                    <h3 className="text-lg font-semibold text-charcoal mb-4">Account Information</h3>
                    <div className="space-y-6">
                        <div className="p-4 border border-dashed border-softPinkBorder rounded-lg">
                            <h4 className="font-semibold text-charcoal mb-2">Company Information</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input name="companyName" value={companyInfo.companyName} onChange={e => handleFormChange(setCompanyInfo, e)} placeholder="Company Name" className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                                <input name="email" value={companyInfo.email} onChange={e => handleFormChange(setCompanyInfo, e)} placeholder="Email Address" className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                                <input name="phone" value={companyInfo.phone} onChange={e => handleFormChange(setCompanyInfo, e)} placeholder="Phone Number" className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                                <input name="address" value={companyInfo.address} onChange={e => handleFormChange(setCompanyInfo, e)} placeholder="Business Address" className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                                <input name="gst" value={taxInfo.gst} onChange={e => handleFormChange(setTaxInfo, e)} placeholder="GST Registration No." className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                                <input name="pan" value={taxInfo.pan} onChange={e => handleFormChange(setTaxInfo, e)} placeholder="Pan Card No." className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                            </div>
                        </div>
                        <div className="p-4 border border-dashed border-softPinkBorder rounded-lg">
                            <h4 className="font-semibold text-charcoal mb-2">Account Admin Credentials</h4>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input name="adminName" value={adminInfo.adminName} onChange={e => handleFormChange(setAdminInfo, e)} placeholder="Admin Name" className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                                <input name="adminEmail" value={adminInfo.adminEmail} onChange={e => handleFormChange(setAdminInfo, e)} placeholder="Admin Email" className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                            </div>
                        </div>
                    </div>
                </div>
            );
            case 3: return (
                 <div>
                    <h3 className="text-lg font-semibold text-charcoal mb-4">Commercial & Pricing Setup</h3>
                     <div className="space-y-6">
                        <div className="p-4 border border-dashed border-softPinkBorder rounded-lg">
                            <h4 className="font-semibold text-charcoal mb-2">Commercial Terms</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input name="initialWallet" value={commercialInfo.initialWallet} onChange={e => handleFormChange(setCommercialInfo, e)} placeholder="Initial Wallet Balance (₹)" type="number" className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                                <input name="topUpLimit" value={commercialInfo.topUpLimit} onChange={e => handleFormChange(setCommercialInfo, e)} placeholder="Wallet Top-up Limit (₹)" type="number" className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                                <input name="minBalanceAlert" value={commercialInfo.minBalanceAlert} onChange={e => handleFormChange(setCommercialInfo, e)} placeholder="Min Balance Alert (₹)" type="number" className="w-full bg-offWhite border border-softPinkBorder rounded-lg p-2.5" />
                            </div>
                        </div>
                        <div className="p-4 border border-dashed border-softPinkBorder rounded-lg">
                             <h4 className="font-semibold text-charcoal mb-2">Product Pricing Configuration</h4>
                             <p className="text-sm text-mediumGray mb-4">Set the rates this account will be charged.</p>
                             <div className="overflow-x-auto">
                                 <table className="w-full text-sm">
                                    <thead className="text-left bg-palePink">
                                        <tr>
                                            <th className="p-2">Product</th>
                                            <th className="p-2">Your Base Rate</th>
                                            <th className="p-2">New Account Rate (₹)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                    {products.map(p => {
                                        const baseRate = currentAccount?.pricingConfigs.find(pc => pc.productId === p.id)?.customRate ?? currentAccount?.pricingConfigs.find(pc => pc.productId === p.id)?.baseRate ?? 0;
                                        return (
                                        <tr key={p.id} className="border-b border-softPinkBorder">
                                            <td className="p-2 font-medium">{p.name}</td>
                                            <td className="p-2 text-mediumGray">₹{baseRate.toFixed(4)}</td>
                                            <td className="p-2"><input type="number" step="0.001" value={pricing[p.id] || ''} onChange={(e) => handlePricingChange(p.id, e.target.value)} placeholder={`e.g., ${(baseRate * 1.2).toFixed(2)}`} className="w-32 bg-offWhite border border-softPinkBorder rounded-md p-1.5"/></td>
                                        </tr>
                                    )})}
                                    </tbody>
                                 </table>
                             </div>
                        </div>
                    </div>
                </div>
            );
            case 4: return (
                <div>
                    <h3 className="text-lg font-semibold text-charcoal mb-4">Review & Confirm</h3>
                    <div className="space-y-4 bg-palePink p-6 rounded-lg border border-softPinkBorder">
                        <div><strong className="text-mediumGray">Account Type:</strong> <span className="font-semibold">{accountType}</span></div>
                        <div><strong className="text-mediumGray">Company:</strong> <span className="font-semibold">{companyInfo.companyName}</span></div>
                        <div><strong className="text-mediumGray">Email:</strong> <span className="font-semibold">{companyInfo.email}</span></div>
                        <div><strong className="text-mediumGray">Admin:</strong> <span className="font-semibold">{adminInfo.adminName}</span></div>
                        <div><strong className="text-mediumGray">Initial Wallet:</strong> <span className="font-semibold text-vibrantPink">₹{parseFloat(commercialInfo.initialWallet).toLocaleString('en-IN')}</span></div>
                        <div className="border-t border-softPinkBorder pt-4">
                            <h4 className="font-semibold text-charcoal mb-2">Pricing Summary</h4>
                            <ul className="list-disc list-inside text-sm">
                                {Object.entries(pricing).map(([prodId, rate]) => {
                                    const prod = products.find(p => p.id === prodId);
                                    return <li key={prodId}>{prod?.name}: <span className="font-mono">₹{rate}</span></li>
                                })}
                            </ul>
                        </div>
                    </div>
                </div>
            );
            default: return null;
        }
    }

    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
            <Stepper steps={STEPS} currentStep={currentStep} />
            <div className="mt-8 min-h-[300px] animate-fade-in">
                {renderStepContent()}
            </div>
            <div className="flex justify-between items-center mt-8 pt-4 border-t border-softPinkBorder">
                <button onClick={handleBack} disabled={currentStep === 1} className="bg-offWhite text-vibrantPink font-semibold py-2 px-5 rounded-lg border border-lightRose hover:bg-lightRose disabled:opacity-50">Back</button>
                {currentStep < STEPS.length ? (
                    <button onClick={handleNext} className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-5 rounded-lg">Next</button>
                ) : (
                    <button onClick={handleSubmit} className="bg-freshGreen hover:bg-darkerGreen text-offWhite font-bold py-2 px-5 rounded-lg">✓ Create Account</button>
                )}
            </div>
        </div>
    );
};

export default CreateAccountWizard;