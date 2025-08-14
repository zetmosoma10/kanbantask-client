import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProfileImage } from "../service/user";
import { toast } from "react-toastify";
import useStore from "../store/store";

const useDeleteProfileImage = () => {
  const queryClient = useQueryClient();
  const setUser = useStore((s) => s.setUser);

  return useMutation({
    mutationFn: deleteProfileImage,
    onSuccess: (data) => {
      toast.success("Image deleted successfully");
      queryClient.setQueryData(["user"], data);

      if (data?.results) {
        setUser(data.results);
      }
    },
    onError: (_error) => {
      toast.error("Error deleting image from the cloud");
    },
  });
};

export default useDeleteProfileImage;
