import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBoard } from "../service/board";

const useCreateBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { name: string }) => createBoard(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
  });
};

export default useCreateBoard;
