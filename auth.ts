import { User, Session } from './types';

const STORAGE_KEY = 'pp_users_v1';
const SESSION_KEY = 'pp_session_v1';

export const loadUsers = (): User[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

export const getSession = (): Session | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setSession = (username: string) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ user: username, ts: Date.now() }));
};

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};