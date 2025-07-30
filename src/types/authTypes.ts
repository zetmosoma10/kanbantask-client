export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponse = {
  success: boolean;
  token: string;
  results: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    createdAt: Date;
    isAdmin: boolean;
    imageUrl: string;
  };
};

export type RegisterPayload = {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
};
