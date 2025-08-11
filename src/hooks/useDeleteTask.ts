import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "../service/task";
import type { ColumnResponseType } from "../types/ColumnTypes";
import type { Response } from "../types/response";
import { toast } from "react-toastify";
import axios from "axios";

const useDeleteTask = (boardId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) => deleteTask(taskId),

    // * UPDATE THE CACHE
    onMutate: async (taskId) => {
      await queryClient.cancelQueries({ queryKey: ["columns", boardId] });

      const prevColumns = queryClient.getQueryData<
        Response<ColumnResponseType[]>
      >(["columns", boardId]);

      if (prevColumns) {
        // * FILTER OUT TASK
        const updatedColumns = prevColumns.results.map((c) => ({
          ...c,
          tasks: c.tasks.filter((t) => t._id !== taskId),
        }));

        // * UPDATE CACHE
        queryClient.setQueryData<Response<ColumnResponseType[]>>(
          ["columns", boardId],
          {
            ...prevColumns,
            results: updatedColumns,
          }
        );
      }

      return { prevColumns };
    },

    // * ON SUCCESS
    onSuccess: () => toast.success("Task deleted successfully"),

    // * HANDLE ERRORS
    onError: (error, _id, context) => {
      if (context?.prevColumns) {
        queryClient.setQueryData(["columns", boardId], context.prevColumns);
      }

      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          toast.error("Task not found");
        } else if (error.response?.status === 400) {
          toast.error("Invalid Task id or path provided");
        }
      }
    },

    // * SYNC CLIENT AND SERVER STATE
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["columns", boardId] });
    },
  });
};

export default useDeleteTask;
