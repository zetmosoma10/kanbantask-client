import type { BoardResponseType } from "../types/boardType";
import type { Response } from "../types/response";
import api from "./axios";

export const fetchAllBoards = async () => {
  const { data } = await api.get<Response<BoardResponseType[]>>("/boards");
  return data;
};

export const createBoard = async (payload: { name: string }) => {
  const { data } = await api.post<Response<BoardResponseType>>(
    "/boards",
    payload
  );
  return data;
};

type Payload = {
  id?: string;
  name: string;
};

export const updateBoard = async (payload: Payload) => {
  const { data } = await api.patch<Response<BoardResponseType>>(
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
