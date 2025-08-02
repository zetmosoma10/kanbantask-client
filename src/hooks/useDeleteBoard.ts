import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBoard } from "../service/board";
import type { Response } from "../types/response";
import type { BoardResponseType } from "../types/boardType";

const useDeleteBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id?: string) => deleteBoard(id),
    // * UPDATE CACHED
    onMutate: async (id?: string) => {
      await queryClient.cancelQueries({ queryKey: ["boards"] });

      const prevBoards = queryClient.getQueryData<
        Response<BoardResponseType[]>
      >(["boards"]);

      if (prevBoards) {
        queryClient.setQueryData<Response<BoardResponseType[]>>(["boards"], {
          ...prevBoards,
          count: prevBoards.count! - 1,
          results: prevBoards.results.filter((b) => b._id !== id),
        });
      }

      return { prevBoards };
    },
    // * HANDLE ERROR
    onError: (_error, _id, context) => {
      if (context?.prevBoards) {
        queryClient.setQueryData(["boards"], context.prevBoards);
      }
    },
    // * SYNC CLIENT AND SERVER STATE
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
  });
};

export default useDeleteBoard;
