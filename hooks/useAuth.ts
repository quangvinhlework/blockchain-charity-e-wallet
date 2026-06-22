import { authService } from '@/services/authService';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AuthResponse, LoginRequest, RegisterRequest } from '../types/auth';
import { getTokenExpirationTime, getUserInfo } from '../utils/jwt';

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  userInfo: {
    username: string | null;
    name: string | null;
    scope: string | null;
    userId: string | null;
  };
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
    error: null,
    userInfo: {
      username: null,
      name: null,
      scope: null,
      userId: null,
    },
  });

  const tokenCheckIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoLogoutTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);


  const logout = useCallback(async (): Promise<void> => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    
    try {
      await authService.logout();
      setAuthState({
        isAuthenticated: false,
        isLoading: false,
        error: null,
        userInfo: {
          username: null,
          name: null,
          scope: null,
          userId: null,
        },
      });

      // Clear intervals và timeouts
      if (tokenCheckIntervalRef.current) {
        clearInterval(tokenCheckIntervalRef.current);
        tokenCheckIntervalRef.current = null;
      }
      if (autoLogoutTimeoutRef.current) {
        clearTimeout(autoLogoutTimeoutRef.current);
        autoLogoutTimeoutRef.current = null;
      }
    } catch (error) {
      console.error('Logout error:', error);
      // Even if logout fails, we should clear local state
      setAuthState({
        isAuthenticated: false,
        isLoading: false,
        error: null,
        userInfo: {
          username: null,
          name: null,
          scope: null,
          userId: null,
        },
      });
    }
  }, []);

  // Function để setup auto logout timeout
  const setupAutoLogout = useCallback((token: string) => {
    if (autoLogoutTimeoutRef.current) {
      clearTimeout(autoLogoutTimeoutRef.current);
    }

    const expirationTime = getTokenExpirationTime(token);
    if (expirationTime) {
      const timeUntilExpiry = expirationTime.getTime() - Date.now();
      if (timeUntilExpiry > 0) {
        autoLogoutTimeoutRef.current = setTimeout(() => {
          logout();
        }, timeUntilExpiry);
      }
    }
  }, [logout]);

  // Function để check và auto refresh token
  const checkAndRefreshToken = useCallback(async () => {
    try {
      const success = await authService.autoRefreshToken();
      if (!success) {
        // Token hết hạn hoặc refresh failed
        setAuthState({
          isAuthenticated: false,
          isLoading: false,
          error: null,
          userInfo: {
            username: null,
            name: null,
            scope: null,
            userId: null,
          },
        });
        return false;
      }

      // Cập nhật state với token mới
      const token = authService.getToken();
      if (token) {
        const info = getUserInfo(token);
        setAuthState(prev => ({
          ...prev,
          isAuthenticated: true,
          userInfo: {
            username: info?.username || null,
            name: info?.name || null,
            scope: info?.scope || null,
            userId: info?.userId || null,
          },
        }));
        setupAutoLogout(token);
      }
      return true;
    } catch (error) {
      console.error('Token check error:', error);
      setAuthState({
        isAuthenticated: false,
        isLoading: false,
        error: 'Session expired',
        userInfo: {
          username: null,
          name: null,
          scope: null,
          userId: null,
        },
      });
      return false;
    }
  }, [setupAutoLogout]);

  // Kiểm tra authentication status khi component mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      // Đồng bộ cache từ storage
      await authService.init();
      const token = authService.getToken();
      
      if (!token) {
        setAuthState(prev => ({
          ...prev,
          isAuthenticated: false,
          isLoading: false,
        }));
        return;
      }

      // Kiểm tra và auto refresh token
      const success = await checkAndRefreshToken();
      
      if (!success) {
        setAuthState(prev => ({
          ...prev,
          isAuthenticated: false,
          isLoading: false,
        }));
        return;
      }

      setAuthState(prev => ({
        ...prev,
        isLoading: false,
      }));

      // Setup interval để kiểm tra token định kỳ (mỗi 1 phút)
      tokenCheckIntervalRef.current = setInterval(() => {
        checkAndRefreshToken();
      }, 60 * 1000); // 1 phút
    };
  
    checkAuthStatus();

    // Cleanup function
    return () => {
      if (tokenCheckIntervalRef.current) {
        clearInterval(tokenCheckIntervalRef.current);
      }
      if (autoLogoutTimeoutRef.current) {
        clearTimeout(autoLogoutTimeoutRef.current);
      }
    };
  }, [checkAndRefreshToken]);

  // Login function
  const login = useCallback(async (credentials: LoginRequest): Promise<AuthResponse> => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const response = await authService.login(credentials);
      console.log('Login response:', response); // Debug log
      
      if (response.code === 200 && response.result.authenticated) {
        const userInfo = getUserInfo(response.result.token || '');
        console.log('Login successful, setting authenticated state'); // Debug log
        setAuthState({
          isAuthenticated: true,
          isLoading: false,
          error: null,
          userInfo: {
            username: userInfo?.username || null,
            name: userInfo?.name || null,
            scope: userInfo?.scope || null,
            userId: userInfo?.userId || null,
          },
        });

        // Setup auto logout timer và token check interval
        setupAutoLogout(response.result.token || '');
        if (tokenCheckIntervalRef.current) {
          clearInterval(tokenCheckIntervalRef.current);
        }
        tokenCheckIntervalRef.current = setInterval(() => {
          checkAndRefreshToken();
        }, 60 * 1000); // 1 phút
      } else {
        console.log('Login failed with response code:', response.code); // Debug log
        setAuthState(prev => ({
          ...prev,
          isAuthenticated: false, // Đảm bảo set false khi login thất bại
          isLoading: false,
          error: response.message || 'Login failed',
        }));
      }
      
      return response;
    } catch (error) {
      console.error('Login error caught:', error); // Debug log
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      setAuthState({
        isAuthenticated: false, // Đảm bảo set false khi có error
        isLoading: false,
        error: errorMessage,
        userInfo: {
          username: null,
          name: null,
          scope: null,
          userId: null,
        },
      });
      throw error;
    }
  }, [setupAutoLogout, checkAndRefreshToken]);

  // Register function
  const register = useCallback(async (userData: RegisterRequest): Promise<AuthResponse> => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const response = await authService.register(userData);
      
      if (response.code === 200 && response.result.authenticated) {
        const userInfo = getUserInfo(response.result.token || '');  
        setAuthState({
          isAuthenticated: true,
          isLoading: false,
          error: null,
          userInfo: {
            username: userInfo?.username || null,
            name: userInfo?.name || null,
            scope: userInfo?.scope || null,
            userId: userInfo?.userId || null,
          },
        });

        // Setup auto logout timer và token check interval
        setupAutoLogout(response.result.token || '');
        if (tokenCheckIntervalRef.current) {
          clearInterval(tokenCheckIntervalRef.current);
        }
        tokenCheckIntervalRef.current = setInterval(() => {
          checkAndRefreshToken();
        }, 60 * 1000); // 1 phút
      } else {
        setAuthState(prev => ({
          ...prev,
          isLoading: false,
          error: response.message || 'Registration failed',
        }));
      }
      
      return response;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      setAuthState({
        isAuthenticated: false,
        isLoading: false,
        error: errorMessage,
        userInfo: {
          username: null,
          name: null,
          scope: null,
          userId: null,
        },
      });
      throw error;
    }
  }, [setupAutoLogout, checkAndRefreshToken]);

  // Refresh token function
  const refreshToken = useCallback(async (): Promise<AuthResponse> => {
    try {
      const response = await authService.refreshToken();
      
      if (response.code === 200 && response.result.authenticated) {
        const userInfo = getUserInfo(response.result.token || '');
        setAuthState(prev => ({
          ...prev,
          isAuthenticated: true,
          error: null,
          userInfo: {
            username: userInfo?.username || null,
            name: userInfo?.name || null,
            scope: userInfo?.scope || null,
            userId: userInfo?.userId || null,
          },
        }));
        
        // Setup auto logout timer với token mới
        setupAutoLogout(response.result.token || '');
      } else {
        setAuthState(prev => ({
          ...prev,
          isAuthenticated: false,
          error: response.message || 'Token refresh failed',
        }));
      }
      
      return response;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Token refresh failed';
      setAuthState(prev => ({
        ...prev,
        isAuthenticated: false,
        error: errorMessage,
        userInfo: {
          username: null,
          name: null,
          scope: null,
          userId: null,
        },
      }));
      throw error;
    }
  }, [setupAutoLogout]);

  // Clear error function
  const clearError = useCallback(() => {
    setAuthState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...authState,
    login,
    register,
    logout,
    refreshToken,
    clearError,
    getToken: authService.getToken.bind(authService),
    getAuthHeaders: authService.getAuthHeaders.bind(authService),
  };
}; 