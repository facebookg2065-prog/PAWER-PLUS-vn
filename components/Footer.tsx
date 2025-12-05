import React from 'react';
import { PAYMENT_METHODS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="w-full pt-8 pb-4 border-t border-white/5 mt-8">
      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
        {PAYMENT_METHODS.map((method) => (
          <div 
            key={method.name} 
            className="flex items-center gap-2 text-muted hover:text-white transition-colors duration-300 opacity-70 hover:opacity-100 cursor-default"
            title={method.name}
          >
            {method.icon}
            <span className="font-semibold text-sm tracking-wide">{method.name}</span>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-8 text-xs text-white/10">
        &copy; {new Date().getFullYear()} Power Plus. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;