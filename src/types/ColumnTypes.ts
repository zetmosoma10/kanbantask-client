export type ColumnRequestType = {
  name: string;
  boardId?: string;
};

export type ColumnResponseType = {
  success: boolean;
  results: {
    _id: string;
    name: string;
    boardId: string;
  }[];
};
