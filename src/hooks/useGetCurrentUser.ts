import { useQuery } from "@tanstack/react-query";
import { fetchCurrentUser } from "../service/user";
import ms from "ms";

const useGetCurrentUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: fetchCurrentUser,
    refetchOnWindowFocus: false,
    staleTime: ms("1h"),
    gcTime: ms("1h"),
  });
};

export default useGetCurrentUser;
