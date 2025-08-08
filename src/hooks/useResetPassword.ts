import { useMutation, useQueryClient } from "@tanstack/react-query";
import { resetPassword } from "../service/auth";

type Payload = {
  id: string | null;
  token: string | null;
  password: string;
};

const useResetPassword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Payload) => resetPassword(payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries();
    },
  });
};

export default useResetPassword;
