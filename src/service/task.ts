import type { Response } from "../types/response";
import type {
  TaskRequestType,
  TaskResponseType,
  TaskUpdateType,
} from "../types/TaskType";
import api from "./axios";

export const createTask = async (payload: TaskRequestType) => {
  const { data } = await api.post<Response<TaskResponseType>>(
    "/tasks",
    payload
  );
  return data;
};

type Payload = {
  _id?: string;
  task: TaskUpdateType;
};

export const updateTask = async (payload: Payload) => {
  const { data } = await api.patch(`/taskss/${payload._id}`, payload.task);
  return data;
};

export const deleteTask = async (taskId: string) => {
  const { data } = await api.delete(`/tasks/${taskId}`);
  return data;
};
