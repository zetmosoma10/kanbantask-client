import { useQuery } from "@tanstack/react-query";
import { fetchCurrentUser } from "../service/user";
import ms from "ms";
import useStore from "../store/store";

const useGetCurrentUser = () => {
  const token = useStore((s) => s.token);

  return useQuery({
    queryKey: ["user"],
    queryFn: fetchCurrentUser,
    refetchOnWindowFocus: false,
    staleTime: ms("1h"),
    gcTime: ms("1h"),
    enabled: !!token,
  });
};

export default useGetCurrentUser;
