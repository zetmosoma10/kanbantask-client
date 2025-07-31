import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBoard } from "../service/board";

const useCreateBoard = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { name: string }) => createBoard(payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
    onError: (error) => console.log(error),
  });
};

export default useCreateBoard;
