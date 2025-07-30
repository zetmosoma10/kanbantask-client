import { useMutation } from "@tanstack/react-query";
import { login } from "../service/auth";
import type { LoginPayload } from "../types/authTypes";

const useLogin = () => {
  return useMutation({
    mutationFn: (data: LoginPayload) => login(data),
    onSuccess: (data) => localStorage.setItem("kanban_token", data.token),
  });
};

export default useLogin;
