export type ColumnType = {
  status: string;
  count: number;
  tasks: {
    _id: string;
    title: string;
    columnId: string;
    description: string;
    subtasks: {
      _id: string;
      title: string;
      isCompleted: boolean;
    }[];
  }[];
};

export type TaskType = {
  success: true;
  results: ColumnType[];
};

export type Task = {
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
