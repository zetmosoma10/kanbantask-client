import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteAccount } from "../service/user";
import { toast } from "react-toastify";

const useDeleteAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (password: string) => deleteAccount(password),
    onSuccess: (data) => {
      toast.success("Account deleted successfully");
      queryClient.clear();
    },
  });
};

export default useDeleteAccount;
