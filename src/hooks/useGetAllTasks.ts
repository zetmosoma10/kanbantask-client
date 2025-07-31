import { useQuery } from "@tanstack/react-query";
import { getAllTasks } from "../service/task";

const useGetAllTasks = (boardId?: string) => {
  return useQuery({
    queryKey: ["tasks", boardId],
    queryFn: () => getAllTasks(boardId),
  });
};

export default useGetAllTasks;
