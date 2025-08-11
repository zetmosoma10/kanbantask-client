import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { TaskRequestType } from "../types/TaskType";
import { createTask } from "../service/task";
import type { Response } from "../types/response";
import type { ColumnResponseType } from "../types/ColumnTypes";

const useCreateTask = (boardId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TaskRequestType) => createTask(data),
    onSuccess: (newTask) => {
      queryClient.setQueryData<Response<ColumnResponseType[]>>(
        ["columns", boardId],
        (oldData) => {
          if (!oldData) return oldData;

          const updatedColumns = oldData.results.map((col) =>
            col._id === newTask.results.column
              ? { ...col, tasks: [newTask.results, ...col.tasks] }
              : col
          );

          return {
            ...oldData,
            results: updatedColumns,
          };
        }
      );
    },

    // * SYNC CLIENT AND SERVER STATE
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ["columns", boardId] }),
  });
};

export default useCreateTask;
