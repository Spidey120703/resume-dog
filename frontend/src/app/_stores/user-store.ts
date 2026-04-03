import {create} from "zustand/react";
import {createJSONStorage, persist} from "zustand/middleware";
import {signIn} from "@/app/_api/auth";

export interface User {
  username: string;
  token: string;
}

export interface UserStore {
  user: User | null;
  signIn: (username: string, password: string) => Promise<void>;
  signOut: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      signIn: async (username: string, password: string) => {
        const res = await signIn({username, password});
        set({user: {username, token: res.data.data}});
      },
      signOut: () => {
        set({ user: null });
      },
    }),
    {
      name: 'user-state',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
    }
  )
)
