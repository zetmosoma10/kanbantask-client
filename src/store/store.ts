/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from "zustand";
import type { UserType } from "../types/userType";

type Store = {
  user: UserType | null;
  setUser: (user: UserType) => void;
};

const useStore = create<Store>((set) => ({
  user: null,
  setUser: (user) => set((state) => ({ user })),
}));

export default useStore;
