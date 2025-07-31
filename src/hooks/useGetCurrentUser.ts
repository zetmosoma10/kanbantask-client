import { useQuery } from "@tanstack/react-query";
import { fetchCurrentUser } from "../service/user";

const useGetCurrentUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: fetchCurrentUser,
  });
};

export default useGetCurrentUser;
