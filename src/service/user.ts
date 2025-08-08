import type { Response } from "../types/response";
import type { UserResponseType } from "../types/userType";
import api from "./axios";

export const fetchCurrentUser = async () => {
  const { data } = await api.get<Response<UserResponseType>>("/user/me");
  return data;
};

export const deleteAccount = async (password: string) => {
  const { data } = await api.post("/user/delete-account", { password });
  return data;
};
