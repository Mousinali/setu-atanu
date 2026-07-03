
import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

// Import sub-page components
import AccountOverview from './AccountOverview';
import CreateAccountWizard from './CreateAccountWizard';
import ManageAccountsPage from './ManageAccountsPage';
import PricingRatesPage from './PricingRatesPage';
import BillingInvoicesPage from './BillingInvoicesPage';
import AccountAuditTrailPage from './AccountAuditTrailPage';

interface AccountManagementPageProps {
  activeTab: string;
  setActiveLink: (link: string) => void;
}

const AVAILABLE_TABS = ['Overview', 'Create Account', 'Manage Accounts', 'Pricing & Rates', 'Billing & Invoices', 'Account Audit Trail'];

const AccountManagementPage: React.FC<AccountManagementPageProps> = ({ activeTab, setActiveLink }) => {
    const { currentUser } = useAuth();
    
    if (!currentUser) return null;

    const renderContent = () => {
        switch (activeTab) {
            case 'Overview':
                return <AccountOverview setActiveLink={setActiveLink} />;
            case 'Create Account':
                return <CreateAccountWizard onAccountCreated={() => setActiveLink('Account & Billing:Manage Accounts')} />;
            case 'Manage Accounts':
                return <ManageAccountsPage />;
            case 'Pricing & Rates':
                return <PricingRatesPage />;
            case 'Billing & Invoices':
                return <BillingInvoicesPage />;
            case 'Account Audit Trail':
                return <AccountAuditTrailPage />;
            default:
                return <AccountOverview setActiveLink={setActiveLink} />;
        }
    };

    return (
        <div className="space-y-6">
            <nav className="flex flex-wrap space-x-2 border-b border-softPinkBorder" aria-label="Tabs">
                {AVAILABLE_TABS.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveLink(`Account & Billing:${tab}`)}
                        className={`${
                            activeTab === tab
                                ? 'border-vibrantPink text-vibrantPink'
                                : 'border-transparent text-mediumGray hover:text-charcoal hover:border-lightGray'
                        } whitespace-nowrap border-b-2 py-3 px-4 font-semibold text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-vibrantPink focus:ring-offset-2 rounded-t-lg`}
                    >
                        {tab}
                    </button>
                ))}
            </nav>
            
            <div className="animate-fade-in">
                {renderContent()}
            </div>
        </div>
    );
};

export default AccountManagementPage;
