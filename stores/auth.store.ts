// stores/auth.store.ts
import { create } from 'zustand';
import { User } from '../types/api.types';
import { authService } from '../services/auth.service';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (payload: {
    email: string;
    password: string;
    role: 'NUTRITIONIST' | 'ATHLETE';
    fullName: string;
    crnNumber?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,

  login: async (email, password) => {
    const result = await authService.login({ email, password });
    set({ user: result.user, isAuthenticated: true });
  },

  register: async (payload) => {
    const result = await authService.register(payload);
    set({ user: result.user, isAuthenticated: true });
  },

  logout: async () => {
    await authService.logout();
    set({ user: null, isAuthenticated: false });
  },

  loadUser: async () => {
    set({ isLoading: true });
    try {
      const hasToken = await authService.hasValidToken();
      if (!hasToken) {
        set({ isLoading: false, isAuthenticated: false });
        return;
      }
      const user = await authService.me();
      set({ user, isAuthenticated: true });
    } catch {
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ isLoading: false });
    }
  },

  setUser: (user) => set({ user, isAuthenticated: !!user }),
}));
