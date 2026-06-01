import React, { createContext, useContext, useState, useCallback } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || 'https://healthvadi.com/api';
const TOKEN_KEY = 'hv_admin_token';

type AuthContextType = {
  token: string | null;
  username: string | null;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string, passwordConfirm: string) => Promise<void>;
  logout: () => void;
};

const AdminAuthContext = createContext<AuthContextType | null>(null);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [username, setUsername] = useState<string | null>(() => localStorage.getItem('hv_admin_username'));

  const login = useCallback(async (user: string, password: string) => {
    const res = await fetch(`${API_BASE}/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      const msg = data?.non_field_errors?.[0] || data?.detail || 'Invalid credentials';
      throw new Error(msg);
    }
    const tok = data.token || data.access || data.key;
    if (!tok) throw new Error('No token received from server');
    localStorage.setItem(TOKEN_KEY, tok);
    localStorage.setItem('hv_admin_username', user);
    setToken(tok);
    setUsername(user);
  }, []);

  const register = useCallback(async (user: string, password: string, passwordConfirm: string) => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    const savedToken = localStorage.getItem(TOKEN_KEY);
    if (savedToken) {
      headers['Authorization'] = `Token ${savedToken}`;
    }
    const res = await fetch(`${API_BASE}/auth/register/`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ username: user, password, password_confirm: passwordConfirm }),
    });
    const data = await res.json();
    if (!res.ok) {
      // Extract the most useful error message from the response
      const firstArrayMsg = (obj: any) => {
        for (const key of Object.keys(obj || {})) {
          if (Array.isArray(obj[key]) && obj[key][0]) return `${key}: ${obj[key][0]}`;
        }
        return null;
      };
      const msg =
        data?.detail ||
        data?.non_field_errors?.[0] ||
        firstArrayMsg(data) ||
        JSON.stringify(data) ||
        'Registration failed';
      throw new Error(msg);
    }
    // Auto-login after registration
    await login(user, password);
  }, [login]);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('hv_admin_username');
    setToken(null);
    setUsername(null);
  }, []);

  return (
    <AdminAuthContext.Provider value={{ token, username, login, register, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  return ctx;
};
