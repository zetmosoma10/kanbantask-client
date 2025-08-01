import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { TaskRequestType } from "../types/TaskType";
import { createTask } from "../service/task";

const useCreateTask = (boardId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TaskRequestType) => createTask(data),
    onSuccess: (_data) => {
      queryClient.invalidateQueries({ queryKey: ["columns", boardId] });
    },
  });
};

export default useCreateTask;
