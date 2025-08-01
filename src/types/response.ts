export type Response<T> = {
  success: boolean;
  count?: string;
  token?: string;
  results: T;
};
