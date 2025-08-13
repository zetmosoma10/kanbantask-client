/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from "zustand";
import type { UserResponseType } from "../types/userType";

type Store = {
  user?: UserResponseType;
  token: string | null;
  isDarkMode: boolean | null;
  logout: () => void;
  toggleTheme: () => void;
  setUser: (_user?: UserResponseType) => void;
  setToken: (_token: string | null) => void;
};

const theme = localStorage.getItem("kanban_theme");

const useStore = create<Store>((set) => ({
  user: undefined,
  isDarkMode: theme ? JSON.parse(theme) : false,
  token: localStorage.getItem("kanban_token"),
  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  setUser: (user) => set((state) => ({ user })),
  setToken: (token) => set((state) => ({ token })),
  logout: () =>
    set((state) => ({
      user: undefined,
      token: null,
    })),
}));

export default useStore;
