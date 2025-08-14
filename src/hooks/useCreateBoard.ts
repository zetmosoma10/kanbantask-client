import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBoard } from "../service/board";
import type { BoardType } from "../types/Board";
import type { Response } from "../types/Response";

const useCreateBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Pick<BoardType, "name">) => createBoard(payload),

    // * ON SUCCESS
    onSuccess: (newBoard) => {
      queryClient.setQueryData<Response<BoardType[]> | undefined>(
        ["boards"],
        (oldData) => {
          if (!oldData) {
            // * CREATE NEW DATA IF NO PREV DATA
            return {
              success: true,
              count: 1,
              results: [newBoard.results],
            };
          }

          return {
            ...oldData,
            count: oldData.count! + 1,
            results: [...oldData.results, newBoard.results],
          };
        }
      );
    },

    // * SYNC SERVER AND CLIENT STATE
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
  });
};

export default useCreateBoard;
