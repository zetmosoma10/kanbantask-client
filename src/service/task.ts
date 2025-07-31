import type { TaskType } from "../types/TaskType";
import api from "./axios";

export const getAllTasks = async (boardId?: string) => {
  const { data } = await api.get<TaskType>(`/tasks/${boardId}`);
  return data;
};
