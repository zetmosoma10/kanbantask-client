import type { LoginRequestType, RegisterRequestType } from "../types/authTypes";
import type { Response } from "../types/response";
import type { UserResponseType } from "../types/userType";
import api from "./axios";

export const login = async (payload: LoginRequestType) => {
  const { data } = await api.post<Response<UserResponseType>>(
    "/auth/login",
    payload
  );
  return data;
};

export const register = async (payload: RegisterRequestType) => {
  const { data } = await api.post<Response<UserResponseType>>(
    "/auth/register",
    payload
  );
  return data;
};

export const forgotPassword = async (email: string) => {
  const { data } = await api.post("/auth/forgot-password", { email });
  return data;
};
