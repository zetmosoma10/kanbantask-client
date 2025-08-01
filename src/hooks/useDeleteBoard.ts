import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBoard } from "../service/board";

const useDeleteBoard = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id?: string) => deleteBoard(id),
    onSuccess: (_data) => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
  });
};

export default useDeleteBoard;
