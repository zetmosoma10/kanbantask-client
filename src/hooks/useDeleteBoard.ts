import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBoard } from "../service/board";
import type { Response } from "../types/response";
import type { BoardResponseType } from "../types/boardType";
import { toast } from "react-toastify";
import axios from "axios";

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

      if (prevBoards && prevBoards.count !== 0) {
        queryClient.setQueryData<Response<BoardResponseType[]>>(["boards"], {
          ...prevBoards,
          count: prevBoards.count! - 1,
          results: prevBoards.results.filter((b) => b._id !== id),
        });
      }

      return { prevBoards };
    },

    // * ON SUCCESS
    onSuccess: () => toast.success("Board deleted successfully"),

    // * HANDLE ERROR
    onError: (error, _id, context) => {
      if (context?.prevBoards) {
        queryClient.setQueryData(["boards"], context.prevBoards);
      }

      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          toast.error("Board already deleted");
        } else if (error.response?.status === 400) {
          toast.error("Invalid board id or path provided");
        }
      }
    },

    // * SYNC CLIENT AND SERVER STATE
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
  });
};

export default useDeleteBoard;
