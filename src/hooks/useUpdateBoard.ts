import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBoard } from "../service/board";
import { toast } from "react-toastify";
import type { Response } from "../types/response";
import type { BoardResponseType } from "../types/boardType";
import axios from "axios";

type Payload = {
  id?: string;
  name: string;
};

const useUpdateBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Payload) => updateBoard(payload),

    // * UPDATE THE CACHE
    onMutate: (reqPayload) => {
      queryClient.cancelQueries({ queryKey: ["boards"] });

      const prevBoards = queryClient.getQueryData<
        Response<BoardResponseType[]>
      >(["boards"]);

      if (prevBoards && prevBoards.count !== 0) {
        queryClient.setQueryData<Response<BoardResponseType[]>>(["boards"], {
          ...prevBoards,
          results: prevBoards.results.map((b) =>
            b._id === reqPayload.id ? { ...b, name: reqPayload.name } : b
          ),
        });
      }

      return { prevBoards };
    },

    // * ON SUCCESS
    onSuccess: () => toast.success("Board updated successfully"),

    // * ERROR HANDLING
    onError: (error, _reqPayload, context) => {
      if (context?.prevBoards) {
        queryClient.setQueryData(["boards"], context.prevBoards);
      }

      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          toast.error("Board not found");
        } else if (error.response?.status === 400) {
          toast.error("Invalid board id or path provided");
        }
      }
    },

    // * SYNC SERVER AND CLIENT STATE
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["boards"] }),
  });
};

export default useUpdateBoard;
