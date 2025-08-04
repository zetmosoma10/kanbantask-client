import type { Response } from "../types/response";
import type { TaskRequestType, TaskResponseType } from "../types/TaskType";
import api from "./axios";

export const createTask = async (payload: TaskRequestType) => {
  const { data } = await api.post<Response<TaskResponseType>>(
    "/tasks",
    payload
  );
  return data;
};

export const deleteTask = async (taskId: string) => {
  const { data } = await api.delete(`/tasks/${taskId}`);
  return data;
};
