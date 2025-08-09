import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../service/auth";
import type { LoginRequestType } from "../types/authTypes";
import useStore from "../store/store";

const useLogin = () => {
  const setToken = useStore((s) => s.setToken);
  const setUser = useStore((s) => s.setUser);

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginRequestType) => login(data),
    onSuccess: (data) => {
      if (data.token) {
        localStorage.setItem("kanban_token", data.token);
        setToken(data.token);
        setUser(data.results);
      }

      queryClient.invalidateQueries();
    },
  });
};

export default useLogin;
