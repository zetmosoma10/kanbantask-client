import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTask } from "../service/task";
import type { TaskUpdateType } from "../types/TaskType";
import type { Response } from "../types/response";
import type { ColumnResponseType } from "../types/ColumnTypes";
import { toast } from "react-toastify";
import axios from "axios";

type Payload = {
  _id?: string;
  task: TaskUpdateType;
};

const useUpdateTask = (boardId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Payload) => updateTask(payload),
    // * UPDATE THE CACHE
    onMutate: async (reqPayload) => {
      await queryClient.cancelQueries({ queryKey: ["columns", boardId] });

      const prevColumns = queryClient.getQueryData<
        Response<ColumnResponseType[]>
      >(["columns", boardId]);

      if (prevColumns) {
        // * REMOVE TASK FROM COLUMN
        const updatedColumns = prevColumns.results.map((c) => ({
          ...c,
          tasks: c.tasks.map((t) =>
            t._id === reqPayload._id
              ? {
                  ...t,
                  ...reqPayload.task,
                  subtasks: reqPayload.task.subtasks
                    ? reqPayload.task.subtasks.map((sub, index) => ({
                        ...t.subtasks?.[index],
                        ...sub,
                      }))
                    : t.subtasks,
                }
              : t
          ),
        }));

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
    // * HANDLE ERRORS
    onError: (error, _payload, context) => {
      if (context?.prevColumns) {
        queryClient.setQueryData(["columns", boardId], context?.prevColumns);
      }

      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          toast.error("Task already Deleted");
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

export default useUpdateTask;
