import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { User } from "../types/User";
import { updateMe } from "../service/user";
import axios from "axios";
import { toast } from "react-toastify";
import useStore from "../store/store";

const useUpdateMe = () => {
  const queryClient = useQueryClient();
  const { setUser } = useStore();

  return useMutation({
    mutationFn: (userData: Pick<User, "firstName" | "lastName" | "email">) =>
      updateMe(userData),
    onSuccess: (responseData) => {
      if (responseData.success) {
        queryClient.setQueryData(["user"], responseData);
        setUser(responseData.results);
        toast.success("User updated.");
      }
    },

    onError: (error) => {
      // ! 404 & 400 ERROR
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404 || error.response?.status === 400) {
          toast.error(error.response.data.message);
        }
      }
    },
  });
};

export default useUpdateMe;
