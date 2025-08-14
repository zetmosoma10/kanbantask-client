import type { BoardType } from "../types/Board";
import type { Response } from "../types/Response";
import api from "./axios";

export const fetchAllBoards = async () => {
  const { data } = await api.get<Response<BoardType[]>>("/boards");
  return data;
};

export const createBoard = async (payload: Pick<BoardType, "name">) => {
  const { data } = await api.post<Response<BoardType>>("/boards", payload);
  return data;
};

type Payload = {
  id?: string;
  name: string;
};

export const updateBoard = async (payload: Payload) => {
  const { data } = await api.patch<Response<BoardType>>(
    `/boards/${payload.id}`,
    {
      name: payload.name,
    }
  );
  return data;
};

export const deleteBoard = async (id?: string) => {
  const { data } = await api.delete(`/boards/${id}`);
  return data;
};
