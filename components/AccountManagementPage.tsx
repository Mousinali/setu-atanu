
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Role } from '../types';

// Import sub-page components
import AccountOverview from './account-management/AccountOverview';
import CreateAccountWizard from './account-management/CreateAccountWizard';
import ManageAccountsPage from './account-management/ManageAccountsPage';
import PricingRatesPage from './account-management/PricingRatesPage';
import BillingInvoicesPage from './account-management/BillingInvoicesPage';
import AccountAuditTrailPage from './account-management/AccountAuditTrailPage';


interface AccountManagementPageProps {
  activeTab: string;
  setActiveLink: (link: string) => void;
}

const TABS: Record<Role, string[]> = {
    [Role.SuperAdmin]: ['Overview', 'Create Account', 'Manage Accounts', 'Pricing & Rates', 'Billing & Invoices', 'Account Audit Trail'],
    [Role.Reseller]: ['Overview', 'Create Account', 'Manage Accounts', 'Pricing & Rates', 'Billing & Invoices'],
    [Role.ChildAccount]: ['Pricing & Rates', 'Billing & Invoices'],
    [Role.Agent]: [],
}


const AccountManagementPage: React.FC<AccountManagementPageProps> = ({ activeTab, setActiveLink }) => {
    const { currentUser } = useAuth();
    
    if (!currentUser) return null;

    const availableTabs = TABS[currentUser.role] || [];
    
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
                // Fallback to the first available tab for the role
                const defaultTab = availableTabs[0];
                 switch (defaultTab) {
                    case 'Overview': return <AccountOverview setActiveLink={setActiveLink} />;
                    case 'Pricing & Rates': return <PricingRatesPage />;
                    default: return <div className="text-center text-mediumGray p-8">Select a tab to get started.</div>;
                 }
        }
    };

    return (
        <div className="space-y-6">
            <nav className="flex flex-wrap space-x-2 border-b border-softPinkBorder" aria-label="Tabs">
                {availableTabs.map((tab) => {
                    let tabName = tab;
                    if (currentUser.role === Role.Reseller) {
                        if (tab === 'Create Account') tabName = 'Create Child';
                        if (tab === 'Manage Accounts') tabName = 'Manage Children';
                    }
                    return (
                        <button
                            key={tab}
                            onClick={() => setActiveLink(`Account & Billing:${tab}`)}
                            className={`${
                                activeTab === tab
                                    ? 'border-vibrantPink text-vibrantPink'
                                    : 'border-transparent text-mediumGray hover:text-charcoal hover:border-lightGray'
                            } whitespace-nowrap border-b-2 py-3 px-4 font-semibold text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-vibrantPink focus:ring-offset-2 rounded-t-lg`}
                        >
                            {tabName}
                        </button>
                    )
                })}
            </nav>
            
            <div className="animate-fade-in">
                {renderContent()}
            </div>
        </div>
    );
};

export default AccountManagementPage;
