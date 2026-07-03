
import React, { useState } from 'react';
import Modal from '../Modal';
import { Account } from '../../types';

interface WalletActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  account: Account;
  action: 'recharge' | 'withdraw';
  onSubmit: (amount: number) => void;
}

const WalletActionModal: React.FC<WalletActionModalProps> = ({ isOpen, onClose, account, action, onSubmit }) => {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }
    if (action === 'withdraw' && numericAmount > account.walletBalance) {
        setError('Withdrawal amount cannot exceed current balance.');
        return;
    }
    onSubmit(numericAmount);
    setAmount('');
    setError('');
    onClose();
  };
  
  const title = action === 'recharge' ? `Recharge Wallet for ${account.companyName}` : `Withdraw Funds from ${account.companyName}`;
  
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <div className="flex justify-between items-baseline">
                <label htmlFor="amount" className="block text-sm font-medium text-charcoal mb-2">Amount (₹)</label>
                <span className="text-xs text-mediumGray">Current Balance: ₹{account.walletBalance.toLocaleString('en-IN')}</span>
            </div>
            <input 
                type="number"
                id="amount"
                value={amount}
                onChange={e => { setAmount(e.target.value); setError(''); }}
                placeholder="0.00"
                className={`w-full bg-offWhite border ${error ? 'border-softRed shadow-error' : 'border-softPinkBorder'} text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus`}
                required
                autoFocus
            />
            {error && <p className="text-sm text-softRed mt-2">{error}</p>}
        </div>
        <div className="flex justify-end gap-4 pt-2">
            <button type="button" onClick={onClose} className="bg-offWhite text-vibrantPink font-semibold py-2 px-5 rounded-lg border border-lightRose hover:bg-lightRose">Cancel</button>
            <button type="submit" className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-5 rounded-lg capitalize">{action}</button>
        </div>
      </form>
    </Modal>
  );
};

export default WalletActionModal;
