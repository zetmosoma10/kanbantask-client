export type MyJwtPayload = {
  firstName: string;
  lastName: string;
  exp?: number;
  iat?: number;
};
