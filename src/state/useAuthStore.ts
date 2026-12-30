import { create } from 'zustand';
import {
  deleteAccount as deleteAccountService,
  getCurrentUser,
  login as loginService,
  logout as logoutService,
  onAuthChange,
  register as registerService,
  changePassword as changePasswordService,
  updateProfileName as updateProfileNameService,
} from '../services/authService';
import type { User } from '../types/User';

interface AuthState {
  user: User | undefined;
  isAuthenticated: boolean;
  // True once the saved session has been checked at app start.
  isInitialized: boolean;
  isLoading: boolean;
  initialize: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  updateProfileName: (name: string) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
}

let initializeStarted = false;

export const useAuthStore = create<AuthState>((set) => ({
  user: undefined,
  isAuthenticated: false,
  isInitialized: false,
  isLoading: false,

  initialize: async () => {
    if (initializeStarted) return;
    initializeStarted = true;

    try {
      const user = await getCurrentUser();
      set({ user, isAuthenticated: user !== undefined });
    } catch (error) {
      console.error(error);
    }
    set({ isInitialized: true });

    // Keeps the store in sync when the token refreshes or the session ends.
    onAuthChange((user) => set({ user, isAuthenticated: user !== undefined }));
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

  updateProfileName: async (name) => {
    const user = await updateProfileNameService(name);
    set({ user, isAuthenticated: true });
  },

  changePassword: async (currentPassword, newPassword) => {
    const email = (useAuthStore.getState().user?.email ?? '').trim();
    await changePasswordService(email, currentPassword, newPassword);
  },

  logout: async () => {
    await logoutService();
    set({ user: undefined, isAuthenticated: false });
  },

  deleteAccount: async () => {
    await deleteAccountService();
    set({ user: undefined, isAuthenticated: false });
  },
}));
