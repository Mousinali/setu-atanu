
import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import WalletDisplay from './WalletDisplay';

interface HeaderProps {
    title: string;
    isDashboard: boolean;
    isCustomizeMode: boolean;
    onToggleCustomizeMode: () => void;
    setActiveLink: (link: string) => void;
}

const Header: React.FC<HeaderProps> = ({ title, isDashboard, isCustomizeMode, onToggleCustomizeMode, setActiveLink }) => {
  const { currentUser, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleProfileClick = () => {
    setActiveLink('Profile');
    setDropdownOpen(false);
  }

  return (
    <header className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
      <div className="flex-1">
        <h1 className="text-3xl font-bold text-charcoal">{title}</h1>
        <p className="text-mediumGray mt-1">
          Welcome back, {currentUser ? currentUser.name : 'Guest'}!
        </p>
      </div>
      <div className="flex items-center gap-4">
        <WalletDisplay setActiveLink={setActiveLink} />

        {isDashboard && (
          <button 
            onClick={onToggleCustomizeMode}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${isCustomizeMode 
              ? 'bg-vibrantPink text-offWhite hover:bg-darkMagenta shadow-subtle hover:shadow-medium' 
              : 'bg-offWhite text-vibrantPink hover:bg-lightRose hover:text-darkMagenta hover:border-vibrantPink border border-lightRose'}`
            }>
            {isCustomizeMode ? 'Done' : 'Customize'}
          </button>
        )}

        <button className="relative p-2 text-mediumGray hover:text-vibrantPink hover:bg-palePink rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            <span className="absolute top-1 right-1 block h-2.5 w-2.5 rounded-full bg-vibrantPink ring-2 ring-offWhite"></span>
        </button>
        <div className="relative" ref={dropdownRef}>
          <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-3 cursor-pointer p-1 rounded-full hover:bg-palePink transition-colors">
            <img src={`https://i.pravatar.cc/40?u=${currentUser?.id}`} alt="User Avatar" className="w-10 h-10 rounded-full object-cover border-2 border-softPinkBorder" />
            <div className="hidden sm:block">
              <p className="font-semibold text-charcoal text-left text-sm">{currentUser?.name}</p>
              <p className="text-xs text-mediumGray text-left">{currentUser?.role}</p>
            </div>
          </button>
          {dropdownOpen && (
             <div className="absolute right-0 mt-2 w-48 bg-offWhite border border-softPinkBorder rounded-lg shadow-elevated z-10 animate-fade-in">
               <ul>
                 <li>
                   <button onClick={handleProfileClick} className="w-full text-left block px-4 py-2 text-sm text-mediumGray hover:bg-palePink hover:text-darkMagenta rounded-t-lg transition-colors">Profile</button>
                 </li>
                 <li>
                   <button 
                    onClick={logout}
                    className="w-full text-left block px-4 py-2 text-sm text-mediumGray hover:bg-palePink hover:text-darkMagenta rounded-b-lg transition-colors"
                   >
                     Sign Out
                   </button>
                 </li>
               </ul>
             </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
