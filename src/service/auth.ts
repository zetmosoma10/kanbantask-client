import type {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
} from "../types/authTypes";
import api from "./axios";

export const login = async (payload: LoginPayload) => {
  const { data } = await api.post<LoginResponse>("/auth/login", payload);
  return data;
};

export const register = async (payload: RegisterPayload) => {
  const { data } = await api.post<LoginResponse>("/auth/register", payload);
  return data;
};
