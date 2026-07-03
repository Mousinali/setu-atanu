
import React from 'react';

const ComplianceItem: React.FC<{ children: React.ReactNode, type?: 'do' | 'dont' }> = ({ children, type = 'do' }) => (
    <li className="flex items-start gap-3">
        <span className={`mt-1 ${type === 'do' ? 'text-freshGreen' : 'text-softRed'}`}>{type === 'do' ? '✅' : '❌'}</span>
        <span>{children}</span>
    </li>
);

const ComplianceGuide: React.FC = () => {
    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-charcoal mb-2">📚 Google RBM Compliance Guide & Best Practices</h2>
                <p className="text-mediumGray">Ensure your account and messaging practices adhere to all required policies to maintain service quality.</p>
            </div>
            
            <div className="p-4 bg-veryLightAmber rounded-lg border border-warmAmber">
                <h3 className="text-lg font-semibold text-charcoal mb-2">⚠️ IMPORTANT DISTINCTION: Google RBM vs. DLT</h3>
                <ul className="list-disc list-inside space-y-1 text-mediumGray text-sm">
                    <li>RCS does **NOT** follow DLT registration (that's for SMS/Voice Calls).</li>
                    <li>RCS is governed by **Google RBM Standards & Carrier Approval**.</li>
                    <li>Templates require verification from both Google and mobile carriers (Jio, Airtel, etc.).</li>
                </ul>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-charcoal">🎯 Business Verification Requirements</h3>
                <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder space-y-2 text-sm text-mediumGray">
                    <ComplianceItem><strong>Business Verification (Mandatory):</strong> Official company registration, GST/PAN (India), and a verified business website (HTTPS) are required.</ComplianceItem>
                    <ComplianceItem><strong>Brand Assets:</strong> Provide a high-quality brand logo (224x224 to 1024x1024px) and define your brand color scheme.</ComplianceItem>
                    <ComplianceItem><strong>Opt-in Consent Management:</strong> You must document how users opt-in and maintain an audit trail. An immediate opt-out mechanism is mandatory.</ComplianceItem>
                </div>
            </div>
            
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-charcoal">🚫 Prohibited Content (Google RBM Acceptable Use Policy)</h3>
                <div className="p-4 bg-veryLightRed/50 rounded-lg border border-softRed/50 space-y-2 text-sm text-mediumGray">
                    <ComplianceItem type="dont"><strong>Strictly Prohibited:</strong> Adult content, violence, illegal products/services, scams, phishing, hate speech, harassment, impersonation, and misinformation.</ComplianceItem>
                    <ComplianceItem type="dont"><strong>Restricted (Requires Additional Approval):</strong> Financial services (banking, crypto), healthcare/medical claims, political content, dating services, and multi-level marketing (MLM).</ComplianceItem>
                </div>
            </div>

            <div className="space-y-4">
                 <h3 className="text-lg font-semibold text-charcoal">✅ Content Best Practices</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="p-4 bg-veryLightGreen/50 rounded-lg border border-freshGreen/50 space-y-2 text-sm text-mediumGray">
                        <p className="font-bold text-charcoal mb-2">DO:</p>
                        <ComplianceItem type="do">Use professional, clear imagery and provide accurate product information.</ComplianceItem>
                        <ComplianceItem type="do">Include your brand logo and identity consistently.</ComplianceItem>
                        <ComplianceItem type="do">Use compelling but truthful Calls to Action (CTAs).</ComplianceItem>
                        <ComplianceItem type="do">Include an unsubscribe/opt-out option in promotional messages.</ComplianceItem>
                    </div>
                     <div className="p-4 bg-veryLightRed/50 rounded-lg border border-softRed/50 space-y-2 text-sm text-mediumGray">
                        <p className="font-bold text-charcoal mb-2">DON'T:</p>
                        <ComplianceItem type="dont">Use misleading headlines or unsubstantiated claims.</ComplianceItem>
                        <ComplianceItem type="dont">Use all-caps text, which is considered shouting.</ComplianceItem>
                        <ComplianceItem type="dont">Hide the unsubscribe option or make it difficult to find.</ComplianceItem>
                        <ComplianceItem type="dont">Send messages without documented opt-in consent.</ComplianceItem>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComplianceGuide;
