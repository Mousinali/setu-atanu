
import React, { useState, useEffect } from 'react';
import { NAV_STRUCTURE } from '../constants';
import { useAuth } from '../contexts/AuthContext';
import { NavItem } from '../types';

interface SidebarProps {
  activeLink: string;
  setActiveLink: (link: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeLink, setActiveLink }) => {
  const { currentUser } = useAuth();
  const [openMenus, setOpenMenus] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Automatically open parent menus of the active link
    const parts = activeLink.split(':');
    if (parts.length > 1) {
        const newOpenMenus = new Set<string>();
        let currentPath = '';
        for (let i = 0; i < parts.length - 1; i++) {
            currentPath = currentPath ? `${currentPath}:${parts[i]}` : parts[i];
            newOpenMenus.add(currentPath);
        }
        setOpenMenus(newOpenMenus);
    }
  }, [activeLink]);

  const toggleMenu = (path: string) => {
    setOpenMenus(prev => {
        const newSet = new Set(prev);
        if (newSet.has(path)) {
            newSet.delete(path);
        } else {
            newSet.add(path);
        }
        return newSet;
    });
  };
  
  const renderLink = (item: NavItem, path: string, level: number): React.ReactNode => {
    const isMenuOpen = openMenus.has(path);
    const isParentActive = activeLink.startsWith(path + ':');
    const isActive = activeLink === path;

    if (item.subLinks) {
        return (
            <li key={path}>
                <button
                    onClick={() => toggleMenu(path)}
                    style={{ paddingLeft: `${16 + level * 16}px` }}
                    className={`w-full flex items-center justify-between gap-4 py-3 rounded-lg transition-colors duration-200 cursor-pointer text-sm font-medium pr-3
                    ${ isParentActive || isActive
                        ? 'bg-lightRose text-darkMagenta border-l-4 border-vibrantPink'
                        : 'text-mediumGray hover:bg-veryLightPink hover:text-charcoal border-l-4 border-transparent'
                    }`}
                >
                    <div className="flex items-center gap-4">
                        {item.icon && React.cloneElement(item.icon, { className: `h-6 w-6 ${isParentActive || isActive ? 'text-vibrantPink' : 'text-mediumGray'}` })}
                        <span>{item.name}</span>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform ${isMenuOpen ? 'rotate-90' : ''}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                </button>
                {isMenuOpen && (
                    <ul className="pt-1 space-y-1">
                        {item.subLinks.map(subLink => renderLink(subLink, `${path}:${subLink.name}`, level + 1))}
                    </ul>
                )}
            </li>
        );
    }

    return (
        <li key={path}>
            <a
                href="#"
                onClick={(e) => { e.preventDefault(); setActiveLink(path); }}
                style={{ paddingLeft: `${16 + level * 16}px` }}
                className={`flex items-center gap-4 py-3 rounded-lg transition-colors duration-200 cursor-pointer text-sm font-medium pr-4
                ${ isActive
                    ? 'bg-lightRose text-darkMagenta border-l-4 border-vibrantPink'
                    : 'text-mediumGray hover:bg-veryLightPink hover:text-charcoal border-l-4 border-transparent'
                }`}
            >
                {item.icon && React.cloneElement(item.icon, { className: `h-6 w-6 ${isActive ? 'text-vibrantPink' : 'text-mediumGray'}` })}
                {level > 0 && !item.icon && <span className="text-lightGray">-</span>}
                <span>{item.name}</span>
            </a>
        </li>
    );
  };

  return (
    <aside className="w-72 flex-shrink-0 bg-offWhite p-4 hidden md:flex flex-col border-r border-softPinkBorder">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="bg-vibrantPink p-2 rounded-lg shadow-subtle flex-shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-offWhite" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5M4.5 12v6.75m15-6.75v6.75M7.5 12a4.5 4.5 0 014.5-4.5 4.5 4.5 0 014.5 4.5" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5V3" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-vibrantPink leading-tight">Setu</h1>
          <p className="text-[10px] text-mediumGray leading-tight whitespace-nowrap">Seamless Enterprise Telecom Unified</p>
        </div>
      </div>
      
      {currentUser && (
          <div className="mb-4 px-2">
              <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded bg-gray-200 text-gray-600`}>
                  {currentUser.role}
              </span>
          </div>
      )}

      <nav className="flex-1 space-y-1 overflow-y-auto">
        <ul>
        {NAV_STRUCTURE.map((group, groupIndex) => (
            <React.Fragment key={group.name || `group-${groupIndex}`}>
              {group.name && <li className="px-4 pt-4 pb-2 text-xs font-bold uppercase text-lightGray tracking-wider">{group.name}</li>}
              {group.links.map((link) => renderLink(link, link.name, 0))}
            </React.Fragment>
          ))}
        </ul>
      </nav>
      <div className="mt-auto p-2">
        <div className="bg-palePink p-4 rounded-lg text-center">
            <h3 className="font-semibold text-charcoal">Need Help?</h3>
            <p className="text-sm text-mediumGray mt-2">Check our docs or contact support.</p>
            <button onClick={() => setActiveLink('Support & Help')} className="mt-4 w-full bg-offWhite hover:bg-lightRose hover:text-darkMagenta text-charcoal font-semibold py-2 px-4 rounded-lg transition-colors border border-softPinkBorder">
                Get Support
            </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
