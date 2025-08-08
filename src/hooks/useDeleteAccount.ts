import { useMutation } from "@tanstack/react-query";
import { deleteAccount } from "../service/user";

const useDeleteAccount = () => {
  return useMutation({
    mutationFn: (password: string) => deleteAccount(password),
  });
};

export default useDeleteAccount;
