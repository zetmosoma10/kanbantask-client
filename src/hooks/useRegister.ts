import { useMutation, useQueryClient } from "@tanstack/react-query";
import { register } from "../service/auth";
import type { RegisterRequestType } from "../types/authTypes";

const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RegisterRequestType) => register(data),
    onSuccess: (data) => {
      if (data.token) {
        localStorage.setItem("kanban_token", data.token);
      }

      queryClient.invalidateQueries({ queryKey: ["boards"] });
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};

export default useRegister;
