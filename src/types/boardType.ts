export type BoardType = {
  success: boolean;
  count: number;
  results: {
    _id: string;
    name: string;
  }[];
};
