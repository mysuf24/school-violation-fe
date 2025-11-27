import { create, StateCreator } from "zustand";
import { persist } from "zustand/middleware";
import api from "@/lib/http";

export type UserRole = "ADMIN" | "BK" | "GURU";

type AuthState = {
  token: string | null;
  username: string | null;
  role: UserRole | null;
  isAuthenticated: boolean;

  
  hasHydrated: boolean;

  login: (payload: { token: string; username: string; role: UserRole }) => void;
  logout: () => void;

  
  setHasHydrated: (value: boolean) => void;
};

const authStoreCreator: StateCreator<AuthState> = (set) => ({
  token: null,
  username: null,
  role: null,
  isAuthenticated: false,
  hasHydrated: false,

  login: ({ token, username, role }) => {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    set({
      token,
      username,
      role,
      isAuthenticated: true,
    });
  },

  logout: () => {
    delete api.defaults.headers.common["Authorization"];
    set({
      token: null,
      username: null,
      role: null,
      isAuthenticated: false,
    });
  },

  setHasHydrated: (value) => set({ hasHydrated: value }),
});

export const useAuthStore = create<AuthState>()(
  persist(authStoreCreator, {
    name: "sv-auth",
    
    onRehydrateStorage: () => (state) => {
      if (!state) return;

      
      if (state.token) {
        api.defaults.headers.common["Authorization"] = `Bearer ${state.token}`;
      }

      
      state.setHasHydrated(true);
    },
  }),
);
