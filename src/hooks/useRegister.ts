import { useMutation } from "@tanstack/react-query";
import { register } from "../service/auth";
import type { RegisterPayload } from "../types/authTypes";

const useRegister = () => {
  return useMutation({
    mutationFn: (data: RegisterPayload) => register(data),
    onSuccess: (data) => localStorage.setItem("kanban_token", data.token),
  });
};

export default useRegister;
