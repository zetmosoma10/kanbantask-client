import { useMutation, useQueryClient } from "@tanstack/react-query";
import { resetPassword } from "../service/auth";
import useStore from "../store/store";

type Payload = {
  id: string | null;
  token: string | null;
  password: string;
};

const useResetPassword = () => {
  const setToken = useStore((s) => s.setToken);
  const setUser = useStore((s) => s.setUser);

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Payload) => resetPassword(payload),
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

export default useResetPassword;
