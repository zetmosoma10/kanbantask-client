import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBoard } from "../service/board";
import type { Response } from "../types/response";
import type { BoardResponseType } from "../types/boardType";

const useCreateBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { name: string }) => createBoard(payload),
    // * UPDATE THE CACHED
    onMutate: async (reqPayload) => {
      await queryClient.cancelQueries({ queryKey: ["boards"] });

      const prevBoards = queryClient.getQueryData<
        Response<BoardResponseType[]>
      >(["boards"]);

      if (prevBoards) {
        queryClient.setQueryData<Response<BoardResponseType[]>>(["boards"], {
          ...prevBoards,
          count: prevBoards.count! + 1,
          results: [
            ...prevBoards.results,
            { ...reqPayload, _id: `time-${Date.now()}` },
          ],
        });
      }

      return { prevCachedData: prevBoards };
    },
    // * ERROR HANDLING
    onError: (_error, _reqPayload, context) => {
      if (context?.prevCachedData) {
        queryClient.setQueryData(["boards"], context.prevCachedData);
      }
    },

    // * SYNC CLIENT STATE WITH SERVER STATE
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
  });
};

export default useCreateBoard;
