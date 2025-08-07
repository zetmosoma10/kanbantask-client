import { useQuery } from "@tanstack/react-query";
import { getAllColumns } from "../service/column";
import ms from "ms";

const useGetAllColumns = (boardId?: string) => {
  return useQuery({
    queryKey: ["columns", boardId],
    queryFn: () => getAllColumns(boardId),
    refetchOnWindowFocus: false,
    staleTime: ms("1h"),
    gcTime: ms("1h"),
  });
};

export default useGetAllColumns;
