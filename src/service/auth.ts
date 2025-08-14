import type { Response } from "../types/Response";
import type { User } from "../types/User";
import api from "./axios";

export const login = async (payload: Pick<User, "email" | "password">) => {
  const { data } = await api.post<Response<User>>("/auth/login", payload);
  return data;
};

export const register = async (
  payload: Pick<User, "email" | "firstName" | "lastName" | "password">
) => {
  const { data } = await api.post<Response<User>>("/auth/register", payload);
  return data;
};

export const forgotPassword = async (email: string) => {
  const { data } = await api.post<{ success: true; message: string }>(
    "/auth/forgot-password",
    { email }
  );
  return data;
};

type ResetPasswordPayload = {
  id: string | null;
  token: string | null;
  password: string;
};

export const resetPassword = async (payload: ResetPasswordPayload) => {
  const { data } = await api.patch<Response<User>>(
    "/auth/reset-password",
    { password: payload.password },
    { params: { token: payload.token, id: payload.id } }
  );
  return data;
};
