import { useQuery } from "@tanstack/react-query";
import { getAllColumns } from "../service/column";

const useGetAllColumns = (boardId?: string) => {
  return useQuery({
    queryKey: ["columns", boardId],
    queryFn: () => getAllColumns(boardId),
  });
};

export default useGetAllColumns;
