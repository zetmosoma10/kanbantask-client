import { toast } from "react-toastify";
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

export const updateProfileImage = async (file: File | null) => {
  if (!file) {
    toast.error("No file selected");
    return;
  }

  const formData = new FormData();
  formData.append("avatar", file);

  const { data } = await api.patch<Response<UserResponseType>>(
    "/user/upload-image",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return data;
};

export const deleteProfileImage = async () => {
  const { data } = await api.delete<Response<UserResponseType>>(
    "/user/delete-image"
  );
  return data;
};
