import { useQuery } from "@tanstack/react-query";
import { fetchAllBoards } from "../service/board";

const useGetAllBoards = () => {
  return useQuery({
    queryKey: ["boards"],
    queryFn: fetchAllBoards,
  });
};

export default useGetAllBoards;
