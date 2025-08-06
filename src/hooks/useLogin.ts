import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../service/auth";
import type { LoginRequestType } from "../types/authTypes";

const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginRequestType) => login(data),
    onSuccess: (data) => {
      if (data.token) {
        localStorage.setItem("kanban_token", data.token);
      }

      queryClient.invalidateQueries({ queryKey: ["boards"] });
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};

export default useLogin;
