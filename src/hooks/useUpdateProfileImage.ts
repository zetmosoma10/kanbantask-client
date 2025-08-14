import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfileImage } from "../service/user";
import { toast } from "react-toastify";
import useStore from "../store/store";

const useUpdateProfileImage = () => {
  const queryClient = useQueryClient();
  const setUser = useStore((s) => s.setUser);

  return useMutation({
    mutationFn: (data: File | null) => updateProfileImage(data),
    onSuccess: (data) => {
      toast.success("Image uploaded successfully");
      queryClient.setQueryData(["user"], data);

      if (data?.results) {
        setUser(data.results);
      }
    },
    onError: (_error) => {
      toast.error("Error uploading image to the cloud");
    },
  });
};

export default useUpdateProfileImage;
