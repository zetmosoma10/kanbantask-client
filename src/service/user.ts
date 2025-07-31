import type { UserResponseType } from "../types/userType";
import api from "./axios";

export const fetchCurrentUser = async () => {
  const { data } = await api.get<UserResponseType>("/user/me");
  return data;
};
