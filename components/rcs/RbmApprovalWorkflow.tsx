
import React from 'react';

const RbmApprovalWorkflow: React.FC = () => {
    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-charcoal mb-2">🔄 RBM Approval Workflow (Google & Carrier Process)</h2>
                <p className="text-mediumGray">Understand the end-to-end process for getting your RCS templates approved and live.</p>
            </div>

            {/* Approval Stages */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-charcoal">Approval Stages</h3>
                <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder">
                    <h4 className="font-bold text-charcoal">Stage 1: Initial Google Verification (Est. 1-2 days)</h4>
                    <p className="text-sm text-mediumGray mt-1">Google verifies your brand details. You will receive an email with a verification link that you **must** click to proceed.</p>
                </div>
                <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder">
                    <h4 className="font-bold text-charcoal">Stage 2: Carrier Review (Est. 3-7 days)</h4>
                    <p className="text-sm text-mediumGray mt-1">After Google's verification, your template is sent to mobile carriers (Jio, Airtel, VI) for independent review of content and business compliance.</p>
                </div>
                <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder">
                    <h4 className="font-bold text-charcoal">Stage 3: Final Approval (Est. 1-2 days)</h4>
                    <p className="text-sm text-mediumGray mt-1">Once all carriers approve, Google issues a final approval, and your template becomes active for use in campaigns.</p>
                </div>
                <div className="text-center font-semibold text-charcoal p-2 bg-palePink rounded-lg">
                    Total Estimated Time: 5-10 business days
                </div>
            </div>
            
            {/* Verification Email */}
            <div className="p-4 bg-veryLightAmber rounded-lg border border-warmAmber">
                <h3 className="text-lg font-semibold text-charcoal mb-2">📧 IMPORTANT: Google Verification Email</h3>
                <p className="text-sm text-mediumGray">You will receive an email from the "Google RCS Business Messaging Team".</p>
                <ul className="list-disc list-inside space-y-1 text-mediumGray text-sm mt-2">
                    <li className="font-bold text-softRed">You MUST click the verification link inside, usually within 48 hours.</li>
                    <li>Check your spam/junk folder if you don't see it in your inbox.</li>
                    <li>Failure to verify will reset the entire approval process.</li>
                </ul>
            </div>
            
            {/* Timeline Tracker */}
             <div className="space-y-4">
                 <h3 className="text-lg font-semibold text-charcoal">📊 Approval Timeline Tracker (Example)</h3>
                <div className="p-4 bg-softCream rounded-lg border border-softPinkBorder">
                     <p className="text-sm font-semibold">Template: <span className="font-normal">Product Showcase</span></p>
                    <div className="mt-4 space-y-3">
                        <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-freshGreen text-offWhite">✓</span>
                            <div>
                                <p className="font-semibold text-charcoal">Submitted</p>
                                <p className="text-xs text-mediumGray">Nov 17, 2025, 10:30 AM</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 opacity-60">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-palePink text-vibrantPink animate-pulse">⏳</span>
                            <div>
                                <p className="font-semibold text-charcoal">Google Verification</p>
                                <p className="text-xs text-mediumGray">In Progress (Est. 1-2 days)</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 opacity-60">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-palePink text-vibrantPink">...</span>
                            <div>
                                <p className="font-semibold text-charcoal">Carrier Review</p>
                                <p className="text-xs text-mediumGray">Pending (Est. 3-7 days)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RbmApprovalWorkflow;
