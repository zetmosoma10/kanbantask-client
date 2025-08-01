import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteColumn } from "../service/column";

const useDeleteColumn = (boardId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id?: string) => deleteColumn(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["columns", boardId] });
    },
  });
};

export default useDeleteColumn;
