import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteAccount } from "../service/user";

const useDeleteAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (password: string) => deleteAccount(password),
    onSuccess: (data) => {
      queryClient.clear();
    },
  });
};

export default useDeleteAccount;
