import type { LoginPayload, LoginResponse } from "../types/authTypes";
import api from "./axios";

export const login = async (payload: LoginPayload) => {
  const { data } = await api.post<LoginResponse>("/auth/login", payload);
  return data;
};
