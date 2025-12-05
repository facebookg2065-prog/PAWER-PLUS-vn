import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface PaymentMethod {
  name: string;
  icon: React.ReactNode;
}

export interface User {
  username: string;
  email: string;
  pass: string;
  created: number;
}

export interface Session {
  user: string;
  ts: number;
}