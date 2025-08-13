import { useQuery } from "@tanstack/react-query";
import { getAllColumns } from "../service/column";
import ms from "ms";
import useStore from "../store/store";

const useGetAllColumns = (boardId?: string) => {
  const token = useStore((s) => s.token);

  return useQuery({
    queryKey: ["columns", boardId],
    queryFn: () => getAllColumns(boardId),
    refetchOnWindowFocus: false,
    staleTime: ms("1h"),
    gcTime: ms("1h"),
    enabled: !!token,
  });
};

export default useGetAllColumns;
