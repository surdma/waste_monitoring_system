import { User } from "@/interfaces";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  user: User;
  updateUser: (updates: Partial<UserState["user"]>) => void;
  resetUser: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: {
        full_name: "Tester One",
        role: "Admin",
        email: "admin@gmail.com",
      },
      updateUser: (updates) =>
        set((state) => ({ user: { ...state.user, ...updates } })),
      resetUser: () =>
        set({ user: { full_name: "", role: "Staff", email: "" } }),
    }),
    { name: "user-storage" }
  )
);
