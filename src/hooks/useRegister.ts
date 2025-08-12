import { useMutation, useQueryClient } from "@tanstack/react-query";
import { register } from "../service/auth";
import type { RegisterRequestType } from "../types/authTypes";
import { toast } from "react-toastify";
import useStore from "../store/store";

const useRegister = () => {
  const setToken = useStore((s) => s.setToken);
  const setUser = useStore((s) => s.setUser);

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RegisterRequestType) => register(data),
    onSuccess: (data) => {
      toast.success("User successfully registered");

      if (data.token) {
        localStorage.setItem("kanban_token", data.token);
        setToken(data.token);
        setUser(data.results);
      }

      queryClient.invalidateQueries();
    },
  });
};

export default useRegister;
