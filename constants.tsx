import React from 'react';
import { NavItem, PaymentMethod } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'الرئيسية', href: '#' },
  { label: 'المنتجات', href: '#' },
  { label: 'التصنيفات', href: '#' },
  { label: 'الدعم', href: '#' },
  { label: 'تسجيل الدخول', href: '#' },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    name: 'Crypto',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#f7931a"/>
        <path d="M13.1 7.5c.9-.2 1.7-.5 1.4-1.6-.2-.9-1.6-1.2-3.1-.8L11 6.3 9.8 6.0 9.6 6.7l1.5.4-.42 1.87-1.6-.42-.4.9 1.6.42L9.5 13l-1.6-.42-.4.9 1.6.42-.98 4.39c.04.01.09.02.13.03 1.0.21 1.7.5 1.4 1.6-.2.9-1.6 1.2-3.1.8" stroke="#fff" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'ETH',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
        <path d="M12 2L20 12L12 9L4 12L12 2Z" fill="#8a8a8a"/>
        <path d="M12 22V13L20 12L12 22Z" fill="#8a8a8a"/>
        <path d="M12 13V22L4 12L12 13Z" fill="#5a5a5a"/>
      </svg>
    ),
  },
  {
    name: 'PayPal',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
         <rect x="2" y="5" width="20" height="14" rx="4" fill="#003087"/>
         <path d="M9.5 9h5.5l-0.8 7H9.5l0.8-7z" fill="#fff" opacity="0.9"/>
         <path d="M16.5 16l-0.5 3h-5l0.5-3" stroke="#fff" strokeWidth="0.5" strokeOpacity="0.5"/>
      </svg>
    ),
  },
  {
    name: 'PAYEER',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="3" fill="#222"/>
        <text x="12" y="16" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#fff" style={{ fontFamily: 'Arial' }}>PAY</text>
      </svg>
    ),
  },
];