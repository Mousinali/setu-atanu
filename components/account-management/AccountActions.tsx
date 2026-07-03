
import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useAccount } from '../../contexts/AccountContext';
import { Account, Role } from '../../types';
import WalletActionModal from './WalletActionModal';

interface AccountActionsProps {
  account: Account;
}

const AccountActions: React.FC<AccountActionsProps> = ({ account }) => {
  const { currentUser } = useAuth();
  const { rechargeWallet, withdrawFunds } = useAccount();
  const [isOpen, setIsOpen] = useState(false);
  const [modalAction, setModalAction] = useState<'recharge' | 'withdraw' | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!currentUser) return null;

  const canManage = 
    (currentUser.role === Role.SuperAdmin && account.role !== Role.SuperAdmin) ||
    (currentUser.role === Role.Reseller && account.parentId === currentUser.id);

  if (!canManage) return null;
  
  const handleActionClick = (action: 'recharge' | 'withdraw') => {
    setModalAction(action);
    setIsOpen(false);
  };
  
  const handleModalSubmit = (amount: number) => {
    if (modalAction === 'recharge') {
        rechargeWallet(account.id, amount);
    } else if (modalAction === 'withdraw') {
        withdrawFunds(account.id, amount);
    }
    setModalAction(null);
  };

  return (
    <>
      <div className="relative" ref={dropdownRef}>
        <button onClick={() => setIsOpen(!isOpen)} className="text-vibrantPink font-semibold p-2 rounded-md hover:bg-palePink transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" /></svg>
        </button>
        {isOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-offWhite border border-softPinkBorder rounded-lg shadow-elevated z-10 animate-fade-in">
            <ul>
              <li><button onClick={() => handleActionClick('recharge')} className="w-full text-left block px-4 py-2 text-sm text-mediumGray hover:bg-palePink hover:text-darkMagenta rounded-t-lg transition-colors">Recharge Wallet</button></li>
              <li><button onClick={() => handleActionClick('withdraw')} className="w-full text-left block px-4 py-2 text-sm text-mediumGray hover:bg-palePink hover:text-darkMagenta rounded-b-lg transition-colors">Withdraw Funds</button></li>
            </ul>
          </div>
        )}
      </div>
      {modalAction && (
        <WalletActionModal
            isOpen={!!modalAction}
            onClose={() => setModalAction(null)}
            account={account}
            action={modalAction}
            onSubmit={handleModalSubmit}
        />
      )}
    </>
  );
};

export default AccountActions;
