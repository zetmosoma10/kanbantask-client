import { useQuery } from "@tanstack/react-query";
import { fetchAllBoards } from "../service/board";
import ms from "ms";
import useStore from "./../store/store";

const useGetAllBoards = () => {
  const token = useStore((s) => s.token);

  return useQuery({
    queryKey: ["boards"],
    queryFn: fetchAllBoards,
    refetchOnWindowFocus: false,
    staleTime: ms("1h"),
    gcTime: ms("1h"),
    enabled: !!token,
  });
};

export default useGetAllBoards;
