import { create } from "zustand";
import type { User } from "../types/User";
import { mountStoreDevtool } from "simple-zustand-devtools";

type Store = {
  user?: User;
  token: string | null;
  isDarkMode: boolean | null;
  logout: () => void;
  toggleTheme: () => void;
  setUser: (_user?: User) => void;
  setToken: (_token: string | null) => void;
};

const theme = localStorage.getItem("kanban_theme");

const useStore = create<Store>((set) => ({
  user: undefined,
  isDarkMode: theme ? JSON.parse(theme) : false,
  token: localStorage.getItem("kanban_token"),
  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  setUser: (user) => set((_state) => ({ user })),
  setToken: (token) => set((_state) => ({ token })),
  logout: () =>
    set((_state) => ({
      user: undefined,
      token: null,
    })),
}));

if (process.env.NODE_ENV === "development") {
  mountStoreDevtool("global-store", useStore);
}

export default useStore;
