import { useMutation } from "@tanstack/react-query";
import { register } from "../service/auth";
import type { RegisterRequestType } from "../types/authTypes";

const useRegister = () => {
  return useMutation({
    mutationFn: (data: RegisterRequestType) => register(data),
    onSuccess: (data) => {
      if (data.token) {
        localStorage.setItem("kanban_token", data.token);
      }
    },
  });
};

export default useRegister;
