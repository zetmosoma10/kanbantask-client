import type {
  ColumnRequestType,
  ColumnResponseType,
} from "../types/ColumnTypes";
import type { Response } from "../types/Response";
import api from "./axios";

export const createColumn = async (payload: ColumnRequestType) => {
  const { data } = await api.post<ColumnResponseType>("/columns", payload, {
    params: {
      boardId: payload.boardId,
    },
  });

  return data;
};

export const getAllColumns = async (boardId?: string) => {
  const { data } = await api.get<Response<ColumnResponseType[]>>("/columns", {
    params: { boardId },
  });

  return data;
};

export const deleteColumn = async (id?: string) => {
  const { data } = await api.delete(`/columns/${id}`);
  return data;
};
