import { useMutation } from "@tanstack/react-query";
import { login } from "../service/auth";
import type { LoginRequestType } from "../types/authTypes";

const useLogin = () => {
  return useMutation({
    mutationFn: (data: LoginRequestType) => login(data),
    onSuccess: (data) => {
      if (data.token) {
        localStorage.setItem("kanban_token", data.token);
      }
    },
  });
};

export default useLogin;
