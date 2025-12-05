import React from 'react';
import { NAV_ITEMS } from '../constants';

interface NavbarProps {
  username?: string;
  onNavigate: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ username, onNavigate }) => {
  return (
    <header className="w-full px-6 py-4 flex items-center justify-between border-b border-[#333]" style={{ background: 'linear-gradient(90deg, #111, #1a1a1a)' }}>
      {/* Moving Logo */}
      <div className="overflow-hidden cursor-pointer" onClick={() => onNavigate('home')}>
        <h1 className="logo-moving text-3xl font-bold text-[#ff2a2a] whitespace-nowrap">
          PAWER PLUS
        </h1>
      </div>
      
      <nav>
        <ul className="flex flex-wrap items-center gap-5 m-0 p-0 list-none">
          {NAV_ITEMS.map((item, index) => {
             // If it's the last item (Login) and we have a username, use the username
             const isLast = index === NAV_ITEMS.length - 1;
             const label = (isLast && username) ? username : item.label;
             
             return (
                <li key={item.label}>
                  <a 
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (item.label === 'الرئيسية') onNavigate('home');
                      else if (item.label === 'الدعم') onNavigate('info');
                      else if (isLast && username) onNavigate('dashboard'); // Click user name goes to dashboard
                      else if (isLast && !username) onNavigate('home'); // Click login goes to home/login
                    }}
                    className="text-[#ddd] text-base font-normal no-underline transition-all duration-300 hover:text-[#ff2a2a] cursor-pointer"
                  >
                    {label}
                  </a>
                </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;