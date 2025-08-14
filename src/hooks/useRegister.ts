import { useMutation, useQueryClient } from "@tanstack/react-query";
import { register } from "../service/auth";
import type { User } from "../types/User";
import { toast } from "react-toastify";
import useStore from "../store/store";

const useRegister = () => {
  const setToken = useStore((s) => s.setToken);
  const setUser = useStore((s) => s.setUser);

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      data: Pick<User, "email" | "firstName" | "lastName" | "password">
    ) => register(data),

    // * ON SUCCESS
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
