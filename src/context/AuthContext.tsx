import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AuthService, type UserProfile, type LoginDto, type RegisterDto } from '../services/authService';
import { getAccessToken, setAuthTokens } from '../services/apiClient';
import { clearPrivateCaches } from '../query/queryClient';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isCustomer: boolean;
  login: (dto: LoginDto) => Promise<UserProfile>;
  register: (dto: RegisterDto) => Promise<UserProfile>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const savedUser = sessionStorage.getItem('kannimar_user_profile');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  const saveUser = (u: UserProfile | null) => {
    setUser(u);
    try {
      if (u) {
        sessionStorage.setItem('kannimar_user_profile', JSON.stringify(u));
      } else {
        sessionStorage.removeItem('kannimar_user_profile');
      }
    } catch {
      // Ignore storage errors
    }
  };

  const refreshProfile = useCallback(async () => {
    try {
      const profile = await AuthService.getProfile();
      saveUser(profile);
    } catch {
      saveUser(null);
      setAuthTokens(null, null);
      clearPrivateCaches();
    }
  }, []);

  // Restore session on initial load
  useEffect(() => {
    const token = getAccessToken();
    if (token) {
      refreshProfile().finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [refreshProfile]);

  const login = async (dto: LoginDto): Promise<UserProfile> => {
    clearPrivateCaches();
    const res = await AuthService.login(dto);
    saveUser(res.user);
    return res.user;
  };

  const register = async (dto: RegisterDto): Promise<UserProfile> => {
    clearPrivateCaches();
    const profile = await AuthService.register(dto);
    return profile;
  };

  const logout = async (): Promise<void> => {
    try {
      await AuthService.logout();
    } finally {
      saveUser(null);
      clearPrivateCaches();
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'ADMIN',
    isCustomer: user?.role === 'CUSTOMER',
    login,
    register,
    logout,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

