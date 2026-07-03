
import { Account, Role, Product, Transaction, Invoice, AuditLog, Channel, WhatsAppTemplateCategory } from '../types';

// --- MOCK DATABASE ---
const PRODUCTS: Product[] = [
  { id: 'prod_sms', name: Channel.SMS, unit: 'SMS' },
  { id: 'prod_whatsapp_mkt', name: 'WhatsApp-Marketing', unit: 'msg' },
  { id: 'prod_whatsapp_util', name: 'WhatsApp-Utility', unit: 'msg' },
  { id: 'prod_rcs', name: Channel.RCS, unit: 'msg' },
  { id: 'prod_voice', name: Channel.Voice, unit: 'min' },
  { id: 'prod_ivr', name: Channel.IVR, unit: 'call' },
  { id: 'prod_email', name: Channel.Email, unit: 'email' },
  { id: 'prod_bot', name: Channel.Bot, unit: 'min' },
  { id: 'prod_callcentre', name: Channel.CallCentre, unit: 'min' },
];

const DEFAULT_FEATURES = {
    createCampaigns: true,
    manageUsers: true,
    viewBilling: true,
    managePricing: true,
    createResellers: true,
    createChildAccounts: true,
    viewAuditLogs: true,
    whiteLabeling: true,
    apiAccess: true,
};

const MOCK_ACCOUNTS: Account[] = [
    {
        id: '1', name: 'Aditya Sharma', email: 'aditya@setu.io', role: Role.SuperAdmin, accountId: '1',
        companyName: 'Setu Admin', phone: '+91-99999-88888', address: 'New Delhi, India', gst: 'N/A', pan: 'N/A', adminName: 'Aditya Sharma', status: 'Active',
        walletBalance: 985000, walletLimits: { topUp: 1000000, minBalanceAlert: 50000 }, autoRecharge: { enabled: false, rechargeAmount: 0, triggerAmount: 0 },
        whiteLabel: { enabled: false }, createdDate: '2023-01-15',
        pricingConfigs: [
            { id: 'pc1', productId: 'prod_sms', baseRate: 0.10, minResellerRate: 0.12, maxResellerRate: 2.00 },
            { id: 'pc2', productId: 'prod_whatsapp_mkt', baseRate: 0.48, minResellerRate: 0.50, maxResellerRate: 1.50 },
        ],
        features: DEFAULT_FEATURES,
        totalRevenue: 4500000,
        totalMessages: 850000000
    },
    {
        id: '3', name: 'Rohan Mehta', email: 'rohan@techconnect.com', role: Role.Reseller, accountId: '3',
        companyName: 'TechConnect Solutions', phone: '+91-98765-43210', address: 'Mumbai, India', gst: '27AABCT1234H1Z0', pan: 'AABCT1234H', adminName: 'Rohan Mehta', status: 'Active',
        walletBalance: 52000, walletLimits: { topUp: 100000, minBalanceAlert: 5000 }, autoRecharge: { enabled: true, rechargeAmount: 10000, triggerAmount: 2000 },
        whiteLabel: { enabled: true, companyName: 'TechConnect Portal', primaryColor: '#2196F3' }, createdDate: '2023-09-15',
        pricingConfigs: [
            { id: 'pc3', productId: 'prod_sms', baseRate: 0.15, customRate: 0.20 },
        ],
        features: DEFAULT_FEATURES,
        totalRevenue: 1000000,
        totalMessages: 100000000
    },
    {
        id: '4', name: 'Anika Gupta', email: 'anika@retailmart.com', role: Role.ChildAccount, accountId: '4',
        companyName: 'RetailMart Pvt Ltd', phone: '+91-91234-56789', address: 'Pune, India', gst: '27AADCA1234B1Z5', pan: 'AADCA1234B', adminName: 'Anika Gupta', status: 'Active',
        walletBalance: 1500, walletLimits: { topUp: 50000, minBalanceAlert: 1000 }, autoRecharge: { enabled: false, rechargeAmount: 0, triggerAmount: 0 },
        whiteLabel: { enabled: false }, createdDate: '2023-10-01',
        pricingConfigs: [
            { id: 'pc4', productId: 'prod_sms', baseRate: 0.20 }, 
        ],
        features: DEFAULT_FEATURES,
        totalMessages: 5000000
    },
];

let MOCK_TRANSACTIONS: Transaction[] = [
    { id: 't1', accountId: '3', type: 'credit', description: 'Wallet Top-up', amount: 10000, date: '2024-07-15', method: 'Card' },
    { id: 't2', accountId: '4', type: 'debit', description: 'SMS Campaign #C101', amount: 1200, date: '2024-07-16' },
];

let MOCK_INVOICES: Invoice[] = [
    { id: 'inv1', accountId: '3', date: '2024-07-17', amount: 8500, status: 'Paid', description: 'Monthly Platform Fee' },
];

let MOCK_AUDIT_LOGS: AuditLog[] = [
    { id: 'au1', timestamp: '2024-07-17 10:45', accountName: 'TechConnect Solutions', userName: 'Aditya Sharma', action: 'Rate updated: Bulk SMS to ₹0.15' },
    { id: 'au2', timestamp: '2024-07-17 09:30', accountName: 'RetailMart Pvt Ltd', userName: 'Rohan Mehta', action: 'Wallet recharged: +₹5,000' },
];

// --- API FUNCTIONS ---
export const getProducts = () => [...PRODUCTS];
export const getAccounts = () => [...MOCK_ACCOUNTS];
export const getTransactions = () => [...MOCK_TRANSACTIONS];
export const getInvoices = () => [...MOCK_INVOICES];
export const getAuditLogs = () => [...MOCK_AUDIT_LOGS];

export const getAccount = (id: string): Account | undefined => {
    return MOCK_ACCOUNTS.find(a => a.id === id);
}

export const updateAccount = (accountId: string, data: Partial<Account>): Account | undefined => {
    const accountIndex = MOCK_ACCOUNTS.findIndex(a => a.id === accountId);
    if (accountIndex > -1) {
        const updatedAccount = { ...MOCK_ACCOUNTS[accountIndex], ...data };
        MOCK_ACCOUNTS[accountIndex] = updatedAccount;
        return updatedAccount;
    }
    return undefined;
}

export const getRateForUser = (accountId: string, channel: Channel | string, templateCategory?: WhatsAppTemplateCategory): number => {
    const account = getAccount(accountId);
    let productId = '';
    if (channel === 'Business WhatsApp' && templateCategory) {
        productId = templateCategory === 'MARKETING' ? 'prod_whatsapp_mkt' : 'prod_whatsapp_util';
    } else {
        const product = PRODUCTS.find(p => p.name === channel);
        if (product) productId = product.id;
    }

    if (!account || !productId) return 99.99;

    const config = account.pricingConfigs.find(p => p.productId === productId);
    
    if (config) {
        return config.customRate ?? config.baseRate;
    }
    return 99.99;
};

export const createAccount = (data: Partial<Account>, creatorId: string) => {
    const newId = String(MOCK_ACCOUNTS.length + 10);
    const newAccount: Account = {
        id: newId,
        accountId: newId,
        name: data.adminName || 'New User',
        email: data.email,
        role: data.role!,
        companyName: data.companyName || 'New Company',
        phone: data.phone || '',
        address: data.address || '',
        gst: data.gst || '',
        pan: data.pan || '',
        adminName: data.adminName || '',
        status: 'Active',
        walletBalance: data.walletBalance || 0,
        walletLimits: data.walletLimits || { topUp: 50000, minBalanceAlert: 1000 },
        autoRecharge: data.autoRecharge || { enabled: false, rechargeAmount: 0, triggerAmount: 0 },
        whiteLabel: data.whiteLabel || { enabled: false },
        createdDate: new Date().toISOString().split('T')[0],
        pricingConfigs: data.pricingConfigs || [],
        features: DEFAULT_FEATURES,
    };
    MOCK_ACCOUNTS.push(newAccount);
    
    MOCK_AUDIT_LOGS.unshift({
        id: `au${MOCK_AUDIT_LOGS.length + 1}`,
        timestamp: new Date().toLocaleString('en-IN'),
        accountName: newAccount.companyName,
        userName: getAccount(creatorId)?.name || 'System',
        action: `${newAccount.role} account created`,
    });
};

export const rechargeWallet = (accountId: string, amount: number, performedById: string) => {
    const account = MOCK_ACCOUNTS.find(a => a.id === accountId);
    const performer = MOCK_ACCOUNTS.find(a => a.id === performedById);

    if (account && performer) {
        account.walletBalance += amount;
        
        MOCK_TRANSACTIONS.unshift({
            id: `t${MOCK_TRANSACTIONS.length + 1}`,
            accountId: accountId,
            type: 'credit',
            description: performedById === accountId ? 'Self Recharge' : `Recharge by ${performer.name}`,
            amount,
            date: new Date().toISOString().split('T')[0],
            method: 'Manual'
        });

        MOCK_AUDIT_LOGS.unshift({
            id: `au${MOCK_AUDIT_LOGS.length + 1}`,
            timestamp: new Date().toLocaleString('en-IN'),
            accountName: account.companyName,
            userName: performer.name,
            action: `Wallet recharged: +₹${amount.toLocaleString('en-IN')}`,
        });
    }
};

export const withdrawFunds = (accountId: string, amount: number, performedById: string): boolean => {
    const account = MOCK_ACCOUNTS.find(a => a.id === accountId);
    const performer = MOCK_ACCOUNTS.find(a => a.id === performedById);

    if (account && performer && account.walletBalance >= amount) {
        account.walletBalance -= amount;

        MOCK_TRANSACTIONS.unshift({
            id: `t${MOCK_TRANSACTIONS.length + 1}`,
            accountId: accountId,
            type: 'debit',
            description: `Withdrawal by ${performer.name}`,
            amount,
            date: new Date().toISOString().split('T')[0],
            method: 'Manual'
        });

        MOCK_AUDIT_LOGS.unshift({
            id: `au${MOCK_AUDIT_LOGS.length + 1}`,
            timestamp: new Date().toLocaleString('en-IN'),
            accountName: account.companyName,
            userName: performer.name,
            action: `Funds withdrawn: -₹${amount.toLocaleString('en-IN')}`,
        });
        return true;
    }
    return false;
};
