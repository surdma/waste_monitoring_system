import { User } from "@/interfaces";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  user: User | null;
  setUser: (user: User | null) => void;
  updateUser: (updates: Partial<UserState["user"]>) => void;
  getUser: () => Promise<User | null>;
  resetUser: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      getUser: async () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const userstorage = localStorage.getItem("user-storage") as any;
        if (userstorage && userstorage.state && userstorage.state.user) {
          return userstorage.state.user as User;
        }
        return null;
      },
      updateUser: (updates) => {
        set((state) => ({ user: { ...state.user, ...updates } }));
      },
      resetUser: () => set({ user: null }),
    }),
    { name: "user-storage" }
  )
);

// ((set) =>
//   ({
//   user: null,
//   setUser: (user) => set({ user }),
//   getUser: async () => {
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     const userstorage = localStorage.getItem("user-storage") as any;
//     if (userstorage && userstorage.state && userstorage.state.user) {
//       return userstorage.state.user;
//     }
//     return null;
//   },
//   updateUser: (updates) =>
//     set((state) => ({ user: { ...state.user, ...updates } })),
//   resetUser: () => set({ user: null }),
// }));
