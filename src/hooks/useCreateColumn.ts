import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ColumnRequestType } from "../types/ColumnTypes";
import { createColumn } from "../service/column";

const useCreateColumn = (boardId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ColumnRequestType) => createColumn(data),
    onSuccess: (_data) => {
      queryClient.invalidateQueries({ queryKey: ["columns", boardId] });
    },
    onError: (error) => console.log(error),
  });
};

export default useCreateColumn;
