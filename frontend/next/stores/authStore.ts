import { create } from 'zustand';
import { type PlatformUser } from '@repo/types';

interface AuthState {
  user: PlatformUser | null;
  isAuthenticated: boolean;
  setUser: (user: PlatformUser | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
