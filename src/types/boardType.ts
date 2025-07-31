export type BoardResponse = {
  _id: string;
  name: string;
};

export type BoardType = {
  success: boolean;
  count: number;
  results: BoardResponse[];
};
