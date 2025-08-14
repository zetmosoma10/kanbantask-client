import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteColumn } from "../service/column";
import type { Response } from "../types/Response";
import type { ColumnResponseType } from "../types/ColumnTypes";
import { toast } from "react-toastify";
import axios from "axios";

const useDeleteColumn = (boardId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id?: string) => deleteColumn(id),

    // * UPDATE CACHED DATA
    onMutate: async (id?: string) => {
      await queryClient.cancelQueries({ queryKey: ["columns", boardId] });

      const prevColumns = queryClient.getQueryData<
        Response<ColumnResponseType[]>
      >(["columns", boardId]);

      if (prevColumns) {
        queryClient.setQueryData(["columns", boardId], {
          ...prevColumns,
          count: prevColumns.count! - 1,
          results: prevColumns.results.filter((c) => c._id !== id),
        });
      }

      return { prevColumns };
    },

    // * ON SUCCESS
    onSuccess: () => toast.success("Column deleted successfully"),

    // * HANDLE ERROR
    onError: (error, _id, context) => {
      if (context?.prevColumns) {
        queryClient.setQueryData(["columns", boardId], context.prevColumns);
      }

      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          toast.error("Column already deleted");
        } else if (error.response?.status === 400) {
          toast.error("Invalid Column id or path provided");
        }
      }
    },

    // * SYNC SERVER AMD CLIENT STATE
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["columns", boardId] });
    },
  });
};

export default useDeleteColumn;
