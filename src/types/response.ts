export type Response<T> = {
  success: boolean;
  count?: string;
  results: T[];
};
