import { z } from "zod";
import type editTaskSchema from "../schemas/editTaskSchema";

export type TaskRequestType = {
  title: string;
  description: string;
  column: string;
  board?: string;
  subtasks: { title: string }[];
};

export type TaskResponseType = {
  _id: string;
  title: string;
  description: string;
  column: string;
  subtasks: {
    _id: string;
    title: string;
    isCompleted: boolean;
  }[];
};

export type TaskUpdateType = z.infer<ReturnType<typeof editTaskSchema>>;
