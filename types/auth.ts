export interface AuthResult {
  authenticated: boolean;
  token: string | null;
}

export interface AuthResponse {
  code: number;
  message: string;
  result: AuthResult;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  email: string;
  name: string;
} 