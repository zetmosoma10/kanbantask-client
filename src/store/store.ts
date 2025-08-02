/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from "zustand";
import type { UserResponseType } from "../types/userType";

type Store = {
  user?: UserResponseType;
  token: string | null;
  setUser: (user?: UserResponseType) => void;
};

const useStore = create<Store>((set) => ({
  user: undefined,
  token: localStorage.getItem("kanban_token"),
  setUser: (user) => set((state) => ({ user })),
}));

export default useStore;
