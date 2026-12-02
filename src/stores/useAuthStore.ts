import { create } from "zustand";
import { AuthState } from "../types/stores/auth-store.type";
import { persist } from "zustand/middleware";
import { createJSONStorage } from "zustand/middleware";
import { UserModelData } from "../types/models/user-model.type";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      setAuthData: ({ access , refresh , user } : { access ?: string; refresh ?: string; user ?: UserModelData }) =>
        set({
          accessToken: access ?? null,
          refreshToken: refresh ?? null,
          user: user ?? null,
        }),

      clearStore: () => {
        set({ user: null, accessToken: null, refreshToken: null });
        useAuthStore.persist.clearStorage();
      },
    }),
    {
      name: "auth-store",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
