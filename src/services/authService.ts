import { apiRequest, setAuthTokens } from './apiClient';

export interface UserProfile {
  id: string;
  userCode: string;
  fullName: string;
  mobile: string;
  email: string;
  role: 'ADMIN' | 'CUSTOMER';
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserProfile;
}

export interface RegisterDto {
  fullName: string;
  mobile: string;
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface ChangePasswordDto {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export const AuthService = {
  async register(dto: RegisterDto): Promise<UserProfile> {
    return apiRequest<UserProfile>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(dto),
    });
  },

  async login(dto: LoginDto): Promise<LoginResponse> {
    const res = await apiRequest<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(dto),
    });
    setAuthTokens(res.accessToken, res.refreshToken);
    return res;
  },

  async logout(): Promise<void> {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } catch {
      // Ignore network errors on logout
    } finally {
      setAuthTokens(null, null);
    }
  },

  async getProfile(): Promise<UserProfile> {
    return apiRequest<UserProfile>('/auth/me');
  },

  async changePassword(
    dto: ChangePasswordDto,
  ): Promise<{ success: boolean; message: string }> {
    return apiRequest<{ success: boolean; message: string }>(
      '/auth/change-password',
      {
        method: 'POST',
        body: JSON.stringify(dto),
      },
    );
  },
};

