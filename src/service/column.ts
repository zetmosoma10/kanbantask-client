import type {
  ColumnRequestType,
  ColumnResponseType,
} from "../types/ColumnTypes";
import api from "./axios";

export const createColumn = async (payload: ColumnRequestType) => {
  console.log("createColumn func call");
  const { data } = await api.post<ColumnResponseType>("/columns", payload, {
    params: {
      boardId: payload.boardId,
    },
  });

  return data;
};
