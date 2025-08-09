import { useMutation } from "@tanstack/react-query";
import { updateProfileImage } from "../service/user";

const useUpdateProfileImage = () => {
  return useMutation({
    mutationFn: (data: File | null) => updateProfileImage(data),
  });
};

export default useUpdateProfileImage;
