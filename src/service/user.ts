import type { Response } from "../types/response";
import type { User } from "../types/User";
import api from "./axios";

export const fetchCurrentUser = async () => {
  const { data } = await api.get<Response<User>>("/user/me");
  return data;
};

export const updateMe = async (
  userData: Pick<User, "firstName" | "lastName" | "email">
) => {
  const { data } = await api.patch("/user/me", userData);
  return data;
};

export const deleteAccount = async (password: string) => {
  const { data } = await api.post("/user/delete-account", { password });
  return data;
};

export const updateProfileImage = async (fileImg: FormData) => {
  const { data } = await api.patch<Response<User>>(
    "/user/upload-image",
    fileImg
  );
  return data;
};

export const deleteProfileImage = async () => {
  const { data } = await api.delete<Response<User>>("/user/delete-image");
  return data;
};
