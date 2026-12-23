import { create } from 'zustand';
import {
  changePassword as changePasswordService,
  deleteAccount as deleteAccountService,
  getCurrentUser,
  login as loginService,
  logout as logoutService,
  onAuthChange,
  register as registerService,
  updateName as updateNameService,
} from '../services/authService';
import type { User } from '../types/User';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  // True once the saved session has been checked at app start.
  isInitialized: boolean;
  isLoading: boolean;
  initialize: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateName: (name: string) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  deleteAccount: () => Promise<void>;
}

let initializeStarted = false;

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isInitialized: false,
  isLoading: false,

  initialize: async () => {
    if (initializeStarted) return;
    initializeStarted = true;

    try {
      const user = await getCurrentUser();
      set({ user, isAuthenticated: user !== null });
    } catch (error) {
      console.error(error);
    }
    set({ isInitialized: true });

    // Keeps the store in sync when the token refreshes, the profile changes or the session ends
    // (for example after a logout on another device).
    onAuthChange((user) => set({ user, isAuthenticated: user !== null }));
  },

  register: async (name, email, password) => {
    set({ isLoading: true });
    try {
      const user = await registerService(name, email, password);
      set({ user, isAuthenticated: true });
    } finally {
      set({ isLoading: false });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const user = await loginService(email, password);
      set({ user, isAuthenticated: true });
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    await logoutService();
    set({ user: null, isAuthenticated: false });
  },

  updateName: async (name) => {
    const user = await updateNameService(name);
    set({ user });
  },

  changePassword: async (currentPassword, newPassword) => {
    await changePasswordService(currentPassword, newPassword);
  },

  deleteAccount: async () => {
    await deleteAccountService();
    set({ user: null, isAuthenticated: false });
  },
}));
