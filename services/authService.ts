import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthResponse, LoginRequest, RegisterRequest } from '../types/auth';
import { getTokenExpirationTime, isTokenExpired } from '../utils/jwt';

const API_BASE_URL = 'https://primary-current-dassie.ngrok-free.app';

class AuthService {
  private tokenKey = 'auth_token';
  private inMemoryToken: string | null = null;

  // Khởi tạo: load token từ AsyncStorage vào bộ đệm
  async init(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem(this.tokenKey);
      this.inMemoryToken = stored || null;
    } catch {
      this.inMemoryToken = null;
    }
  }

  // Lưu token (Async + cache)
  private async saveTokenAsync(token: string): Promise<void> {
    this.inMemoryToken = token;
    try {
      await AsyncStorage.setItem(this.tokenKey, token);
    } catch {}
  }

  // Lấy token đồng bộ từ cache (đã được init trước đó)
  getToken(): string | null {
    return this.inMemoryToken;
  }

  // Lấy token bất đồng bộ trực tiếp từ storage và cập nhật cache
  async getTokenAsync(): Promise<string | null> {
    try {
      const value = await AsyncStorage.getItem(this.tokenKey);
      this.inMemoryToken = value || null;
      return this.inMemoryToken;
    } catch {
      return null;
    }
  }

  // Xóa token (Async + cache)
  private async removeTokenAsync(): Promise<void> {
    this.inMemoryToken = null;
    try {
      await AsyncStorage.removeItem(this.tokenKey);
    } catch {}
  }

  // Kiểm tra xem user đã đăng nhập chưa
  isAuthenticated(): boolean {
    const token = this.getToken();
    return token !== null && !isTokenExpired(token);
  }

  // Kiểm tra token có hết hạn không
  isTokenExpired(): boolean {
    const token = this.getToken();
    return token === null || isTokenExpired(token);
  }

  // Kiểm tra token có cần refresh không (gần hết hạn trong 5 phút)
  shouldRefreshToken(): boolean {
    const token = this.getToken();
    if (!token) return false;

    const expirationTime = getTokenExpirationTime(token);
    if (!expirationTime) return false;

    const currentTime = new Date();
    const timeUntilExpiry = expirationTime.getTime() - currentTime.getTime();
    const fiveMinutesInMs = 5 * 60 * 1000; // 5 phút

    // Refresh nếu token sẽ hết hạn trong 5 phút
    return timeUntilExpiry <= fiveMinutesInMs && timeUntilExpiry > 0;
  }

  // Tự động refresh token nếu cần thiết
  async autoRefreshToken(): Promise<boolean> {
    try {
      if (this.isTokenExpired()) {
        // Token đã hết hạn, logout
        await this.logout();
        return false;
      }

      if (this.shouldRefreshToken()) {
        // Token gần hết hạn, refresh
        const response = await this.refreshToken();
        return response.code === 200 && response.result.authenticated;
      }

      return true; // Token vẫn còn hạn
    } catch (error) {
      console.error('Auto refresh token error:', error);
      await this.logout();
      return false;
    }
  }

  // Đăng nhập
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        // Cố gắng đọc body lỗi theo cấu trúc AuthResponse
        try {
          const errorData: AuthResponse = await response.json();
          return errorData;
        } catch {
          return {
            code: response.status,
            message: `HTTP ${response.status}`,
            result: { authenticated: false, token: '' },
          };
        }
      }

      const data: AuthResponse = await response.json();
      
      if (data.code === 200 && data.result.authenticated) {
        await this.saveTokenAsync(data.result.token || '');
      }

      return data;
    } catch (error) {
      return {
        code: 500,
        message: 'Network request failed',
        result: { authenticated: false, token: '' },
      };
    }
  }

  // Đăng ký
  async register(userData: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        // Cố gắng đọc body lỗi theo cấu trúc AuthResponse
        try {
          const errorData: AuthResponse = await response.json();
          return errorData;
        } catch {
          return {
            code: response.status,
            message: `HTTP ${response.status}`,
            result: { authenticated: false, token: '' },
          };
        }
      }

      const data: AuthResponse = await response.json();
      
      if (data.code === 200 && data.result.authenticated) {
        await this.saveTokenAsync(data.result.token || '');
      }

      return data;
    } catch (error) {
      return {
        code: 500,
        message: 'Network request failed',
        result: { authenticated: false, token: '' },
      };
    }
  }

  // Đăng xuất
  async logout(): Promise<void> {
    try {
      const jwtToken = this.getToken();
      if (jwtToken) {
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${jwtToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            token: jwtToken,
          }),
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      await this.removeTokenAsync();
    }
  }

  // Refresh token
  async refreshToken(): Promise<AuthResponse> {
    try {
      const token = this.getToken();
      if (!token) {
        throw new Error('No token available');
      }

      const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: AuthResponse = await response.json();
      
      if (data.code === 200 && data.result.authenticated) {
        await this.saveTokenAsync(data.result.token || '');
      }

      return data;
    } catch (error) {
      console.error('Refresh token error:', error);
      throw error;
    }
  }

  // Tạo headers với token cho các API calls khác
  getAuthHeaders(): Record<string, string> {
    const token = this.getToken();
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    };
  }
}

// Export instance singleton
export const authService = new AuthService();
