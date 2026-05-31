'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { supabase } from '@/lib/supabase';

const FREE_QUOTA = 30000;

interface User {
  phone: string;
  nickname: string;
  createdAt: string;
}

interface UserContextType {
  user: User | null;
  isLoggedIn: boolean;
  quotaUsed: number;
  quotaLimit: number;
  remainingQuota: number;
  loading: boolean;
  login: (phone: string) => Promise<void>;
  logout: () => void;
  addUsage: (chars: number) => Promise<boolean>;
  resetQuota: (newLimit?: number) => Promise<void>;
}

const UserContext = createContext<UserContextType>({
  user: null, isLoggedIn: false, quotaUsed: 0, quotaLimit: FREE_QUOTA,
  remainingQuota: FREE_QUOTA, loading: true,
  login: async () => {}, logout: () => {}, addUsage: async () => true, resetQuota: async () => {},
});

export function useUser() { return useContext(UserContext); }

function getSession(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('yc_session');
}

export default function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [quotaUsed, setQuotaUsed] = useState(0);
  const [quotaLimit, setQuotaLimit] = useState(FREE_QUOTA);
  const [loading, setLoading] = useState(true);

  // Load user from session on mount
  useEffect(() => {
    const session = getSession();
    if (!session) { setLoading(false); return; }
    const phone = session;
    loadUserData(phone);
  }, []);

  const loadUserData = async (phone: string) => {
    try {
      // Get or create user
      const { data: users } = await supabase.from('users').select('*').eq('phone', phone).maybeSingle();
      if (!users) {
        await supabase.from('users').insert({ phone, nickname: `用户${phone.slice(-4)}` });
      }

      // Get or create quota
      const { data: quotas } = await supabase.from('quotas').select('*').eq('phone', phone).maybeSingle();
      if (!quotas) {
        await supabase.from('quotas').insert({ phone, used_words: 0, limit_words: FREE_QUOTA });
        setQuotaLimit(FREE_QUOTA);
        setQuotaUsed(0);
      } else {
        setQuotaLimit(quotas.limit_words);
        setQuotaUsed(quotas.used_words);
      }

      const userData = users || { phone, nickname: `用户${phone.slice(-4)}`, created_at: new Date().toISOString() };
      setUser({ phone: userData.phone, nickname: userData.nickname, createdAt: userData.created_at });
    } catch (e) {
      console.error('Load user error:', e);
    }
    setLoading(false);
  };

  const isLoggedIn = !!user;
  const remainingQuota = Math.max(0, quotaLimit - quotaUsed);

  const login = useCallback(async (phone: string) => {
    localStorage.setItem('yc_session', phone);
    setLoading(true);
    await loadUserData(phone);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('yc_session');
    setUser(null);
    setQuotaUsed(0);
    setQuotaLimit(FREE_QUOTA);
  }, []);

  const addUsage = useCallback(async (chars: number): Promise<boolean> => {
    if (!user) return false;
    const updated = quotaUsed + chars;
    setQuotaUsed(updated);
    try {
      await supabase.from('quotas').update({ used_words: updated, updated_at: new Date().toISOString() }).eq('phone', user.phone);
    } catch (e) { console.error('Update quota error:', e); }
    return updated <= quotaLimit;
  }, [user, quotaUsed, quotaLimit]);

  const resetQuota = useCallback(async (newLimit?: number) => {
    if (!user) return;
    const limit = newLimit || quotaLimit;
    setQuotaUsed(0);
    setQuotaLimit(limit);
    try {
      await supabase.from('quotas').update({ used_words: 0, limit_words: limit, updated_at: new Date().toISOString() }).eq('phone', user.phone);
    } catch (e) { console.error('Reset quota error:', e); }
  }, [user, quotaLimit]);

  return (
    <UserContext.Provider value={{ user, isLoggedIn, quotaUsed, quotaLimit, remainingQuota, loading, login, logout, addUsage, resetQuota }}>
      {children}
    </UserContext.Provider>
  );
}
