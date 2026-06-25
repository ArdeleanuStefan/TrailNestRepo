import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { fetchCurrentUser, loginApi, logoutApi, registerApi, type AuthUser, type RegisterPayload } from '@/lib/api';

interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  login: (login: string, password: string) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,

      login: async (login, password) => {
        const response = await loginApi(login, password);
        set({ isAuthenticated: true, user: response.user });
      },

      register: async (payload) => {
        const response = await registerApi(payload);
        set({ isAuthenticated: true, user: response.user });
      },

      logout: async () => {
        try {
          await logoutApi();
        } finally {
          set({ isAuthenticated: false, user: null });
        }
      },

      restoreSession: async () => {
        try {
          const response = await fetchCurrentUser();
          set({ isAuthenticated: true, user: response.user });
        } catch {
          set({ isAuthenticated: false, user: null });
        }
      },
    }),
    {
      name: 'trailnest-auth',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
      merge: (persisted, current) => {
        const saved = persisted as Partial<AuthState> | undefined;
        return {
          ...current,
          ...saved,
          isAuthenticated: current.isAuthenticated || Boolean(saved?.isAuthenticated),
          user: current.user ?? saved?.user ?? null,
        };
      },
    },
  ),
);
