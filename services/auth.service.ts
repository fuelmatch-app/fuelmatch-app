// services/auth.service.ts
import * as SecureStore from 'expo-secure-store';
import api, { STORAGE_KEYS } from './api';
import { AuthResponse, ApiResponse, Role } from '../types/api.types';

interface RegisterPayload {
  email: string;
  password: string;
  role: Role;
  fullName: string;
  crnNumber?: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

export const authService = {
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const { data } = await api.post<ApiResponse<AuthResponse>>('/auth/register', payload);
    await this._saveTokens(data.data.accessToken, data.data.refreshToken);
    return data.data;
  },

  async login(payload: LoginPayload): Promise<AuthResponse> {
    const { data } = await api.post<ApiResponse<AuthResponse>>('/auth/login', payload);
    await this._saveTokens(data.data.accessToken, data.data.refreshToken);
    return data.data;
  },

  async logout(): Promise<void> {
    const refreshToken = await SecureStore.getItemAsync(STORAGE_KEYS.REFRESH_TOKEN);
    if (refreshToken) {
      await api.post('/auth/logout', { refreshToken }).catch(() => {});
    }
    await SecureStore.deleteItemAsync(STORAGE_KEYS.ACCESS_TOKEN);
    await SecureStore.deleteItemAsync(STORAGE_KEYS.REFRESH_TOKEN);
  },

  async me() {
    const { data } = await api.get<ApiResponse<AuthResponse['user']>>('/auth/me');
    return data.data;
  },

  async _saveTokens(accessToken: string, refreshToken: string) {
    await Promise.all([
      SecureStore.setItemAsync(STORAGE_KEYS.ACCESS_TOKEN, accessToken),
      SecureStore.setItemAsync(STORAGE_KEYS.REFRESH_TOKEN, refreshToken),
    ]);
  },

  async hasValidToken(): Promise<boolean> {
    const token = await SecureStore.getItemAsync(STORAGE_KEYS.ACCESS_TOKEN);
    return !!token;
  },
};
