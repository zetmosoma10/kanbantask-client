import type { TaskResponseType } from "./TaskType";

export type ColumnRequestType = {
  name: string;
  boardId?: string;
};

export type ColumnResponseType = {
  _id: string;
  name: string;
  count: number;
  boardId: string;
  createdAt: Date;
  tasks: TaskResponseType[];
};
