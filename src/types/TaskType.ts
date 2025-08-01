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
