
import React, { createContext, useContext, ReactNode, useCallback, useState, useEffect } from 'react';
import { Account, Role, Product, Transaction, Invoice, AuditLog, Channel, WhatsAppTemplateCategory } from '../types';
import * as accountService from '../services/accountService';
import { useAuth } from './AuthContext';

interface AccountContextType {
  products: Product[];
  accounts: Account[];
  currentAccount: Account | null;
  transactions: Transaction[];
  invoices: Invoice[];
  auditLogs: AuditLog[];
  getAccountDetails: (accountId: string) => Account | undefined;
  getRateForUser: (accountId: string, channel: Channel, templateCategory?: WhatsAppTemplateCategory) => number;
  rechargeWallet: (accountId: string, amount: number) => void;
  withdrawFunds: (accountId: string, amount: number) => void;
  createAccount: (accountData: Partial<Account>) => void;
  updateAccount: (accountId: string, data: Partial<Account>) => void;
  refreshAccountData: () => void;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export const AccountProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [currentAccount, setCurrentAccount] = useState<Account | null>(null);

  const refreshAccountData = useCallback(() => {
    setProducts(accountService.getProducts());
    setAccounts(accountService.getAccounts());
    setTransactions(accountService.getTransactions());
    setInvoices(accountService.getInvoices());
    setAuditLogs(accountService.getAuditLogs());
  }, []);

  useEffect(() => {
    refreshAccountData();
  }, []);

  useEffect(() => {
    if (currentUser) {
        const acc = accountService.getAccount(currentUser.id);
        setCurrentAccount(acc || null);
    } else {
        setCurrentAccount(null);
    }
  }, [currentUser, accounts]);

  const getAccountDetails = useCallback((accountId: string) => {
    return accountService.getAccount(accountId);
  }, []);

  const getRateForUser = useCallback((accountId: string, channel: Channel, templateCategory?: WhatsAppTemplateCategory): number => {
    return accountService.getRateForUser(accountId, channel, templateCategory);
  }, []);
  
  const rechargeWallet = useCallback((accountId: string, amount: number) => {
    if (currentUser) {
      accountService.rechargeWallet(accountId, amount, currentUser.id);
      refreshAccountData();
    }
  }, [refreshAccountData, currentUser]);
  
  const withdrawFunds = useCallback((accountId: string, amount: number) => {
      if (currentUser) {
          const success = accountService.withdrawFunds(accountId, amount, currentUser.id);
          if (success) {
              refreshAccountData();
          } else {
              alert('Withdrawal failed. Insufficient funds or account not found.');
          }
      }
  }, [refreshAccountData, currentUser]);
  
  const createAccount = useCallback((accountData: Partial<Account>) => {
      accountService.createAccount(accountData, currentUser?.id || '1');
      refreshAccountData();
  }, [refreshAccountData, currentUser]);

  const updateAccount = useCallback((accountId: string, data: Partial<Account>) => {
    accountService.updateAccount(accountId, data);
    refreshAccountData();
  }, [refreshAccountData]);

  const value = {
    products,
    accounts,
    currentAccount,
    transactions,
    invoices,
    auditLogs,
    getAccountDetails,
    getRateForUser,
    rechargeWallet,
    withdrawFunds,
    createAccount,
    updateAccount,
    refreshAccountData,
  };

  return (
    <AccountContext.Provider value={value}>
      {children}
    </AccountContext.Provider>
  );
};

export const useAccount = (): AccountContextType => {
  const context = useContext(AccountContext);
  if (context === undefined) {
    throw new Error('useAccount must be used within an AccountProvider');
  }
  return context;
};
