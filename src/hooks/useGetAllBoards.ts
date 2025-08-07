import { useQuery } from "@tanstack/react-query";
import { fetchAllBoards } from "../service/board";
import ms from "ms";

const useGetAllBoards = () => {
  return useQuery({
    queryKey: ["boards"],
    queryFn: fetchAllBoards,
    refetchOnWindowFocus: false,
    staleTime: ms("1h"),
    gcTime: ms("1h"),
  });
};

export default useGetAllBoards;
