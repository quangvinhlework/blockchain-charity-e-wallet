import { useAuth } from '@/hooks/useAuth';
import { AuthResponse, LoginRequest, RegisterRequest } from '@/types/auth';
import React, { createContext, ReactNode, useContext } from 'react';

interface authContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  userInfo: {
    username: string | null;
    name: string | null;
    scope: string | null;
    userId: string | null;
  };
  login: (credentials: LoginRequest) => Promise<AuthResponse>;
  register: (userData: RegisterRequest) => Promise<AuthResponse>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<AuthResponse>;
  clearError: () => void;
  getToken: () => string | null;
  getAuthHeaders: () => Record<string, string>;
}

const AuthContext = createContext<authContextType | undefined>(undefined);

interface authProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<authProviderProps> = ({ children }) => {
  const auth = useAuth();

  return (
    <AuthContext.Provider value={{
      ...auth
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = (): authContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}; 