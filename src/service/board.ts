import type { BoardType } from "../types/boardType";
import api from "./axios";

export const fetchAllBoards = async () => {
  const { data } = await api.get<BoardType>("/boards");
  return data;
};
