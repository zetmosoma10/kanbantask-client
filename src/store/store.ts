/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from "zustand";
import type { UserResponseType } from "../types/userType";

type Store = {
  user?: UserResponseType;
  token: string | null;
  logout: () => void;
  setUser: (_user?: UserResponseType) => void;
  setToken: (_token: string | null) => void;
};

const useStore = create<Store>((set) => ({
  user: undefined,
  token: localStorage.getItem("kanban_token"),
  setUser: (user) => set((state) => ({ user })),
  setToken: (token) => set((state) => ({ token })),
  logout: () =>
    set((state) => ({
      user: undefined,
      token: null,
    })),
}));

export default useStore;
