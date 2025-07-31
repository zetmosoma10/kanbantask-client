import { useQuery } from "@tanstack/react-query";
import { getAllTasks } from "../service/task";
import ms from "ms";

const useGetAllTasks = (boardId?: string) => {
  return useQuery({
    queryKey: ["tasks", boardId],
    queryFn: () => getAllTasks(boardId),
    refetchOnWindowFocus: false,
    staleTime: ms("1h"),
  });
};

export default useGetAllTasks;
