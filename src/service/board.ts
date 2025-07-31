import type { BoardResponse, BoardType } from "../types/boardType";
import api from "./axios";

export const fetchAllBoards = async () => {
  const { data } = await api.get<BoardType>("/boards");
  return data;
};

export const createBoard = async (payload: { name: string }) => {
  const { data } = await api.post<BoardResponse>("/boards", payload);
  return data;
};

export const deleteBoard = async (id?: string) => {
  const { data } = await api.delete<BoardResponse>(`/boards/${id}`);
  return data;
};
