
import React from 'react';

const ComplianceItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start gap-3">
        <span className="text-freshGreen mt-1">✅</span>
        <span>{children}</span>
    </li>
);

const RiskItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start gap-3">
        <span className="text-softRed mt-1">⚠️</span>
        <span>{children}</span>
    </li>
);

const ComplianceGuide: React.FC = () => {
    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle">
            <h2 className="text-2xl font-bold text-charcoal mb-2">📚 WhatsApp Business API Compliance Checklist</h2>
            <p className="text-mediumGray mb-6">Ensure your account and messaging practices adhere to all required policies to maintain service quality.</p>
            
            <div className="space-y-6">
                <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder">
                    <h3 className="text-lg font-semibold text-charcoal mb-3">1️⃣ Account Setup Compliance</h3>
                    <ul className="space-y-2 text-mediumGray">
                        <ComplianceItem>Business account verified with official documents</ComplianceItem>
                        <ComplianceItem>Phone number verified with carrier</ComplianceItem>
                        <ComplianceItem>Business Solution Provider (BSP) onboarded</ComplianceItem>
                        <ComplianceItem>Two-factor authentication enabled</ComplianceItem>
                    </ul>
                </div>
                
                <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder">
                    <h3 className="text-lg font-semibold text-charcoal mb-3">3️⃣ Messaging Compliance</h3>
                     <ul className="space-y-2 text-mediumGray">
                        <ComplianceItem>Send messages ONLY to opted-in users</ComplianceItem>
                        <ComplianceItem>Respect 24-hour service window (non-marketing)</ComplianceItem>
                        <ComplianceItem>Honor opt-out requests within 24 hours</ComplianceItem>
                    </ul>
                </div>

                 <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder">
                    <h3 className="text-lg font-semibold text-charcoal mb-3">5️⃣ India-Specific (TRAI/DLT) Compliance</h3>
                     <ul className="space-y-2 text-mediumGray">
                        <ComplianceItem>DLT entity registration with telecom provider</ComplianceItem>
                        <ComplianceItem>Header (Sender ID) approval from DLT</ComplianceItem>
                        <ComplianceItem>Template ID registered with DLT</ComplianceItem>
                        <ComplianceItem>NDNC/DND list scrubbing before sending</ComplianceItem>
                    </ul>
                </div>

                <div className="p-4 bg-veryLightRed/50 rounded-lg border border-softRed/50">
                    <h3 className="text-lg font-semibold text-darkerRed mb-3">Suspension Risk Factors</h3>
                    <ul className="space-y-2 text-mediumGray">
                        <RiskItem>Quality score drops below 87%</RiskItem>
                        <RiskItem>User complaints exceed 1% of messages</RiskItem>
                        <RiskItem>Sending to opted-out/DND numbers</RiskItem>
                    </ul>
                </div>

                <div className="pt-4 flex gap-4 text-sm">
                    <button className="font-semibold text-offWhite bg-vibrantPink hover:bg-darkMagenta py-2 px-4 rounded-lg">Report Issue</button>
                    <button className="font-semibold text-charcoal bg-palePink hover:bg-lightRose py-2 px-4 rounded-lg">Appeal Decision</button>
                </div>
            </div>
        </div>
    );
};

export default ComplianceGuide;
