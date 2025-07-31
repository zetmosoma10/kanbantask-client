export type UserType = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: Date;
  isAdmin: boolean;
  imageUrl: string;
};

export type UserResponseType = {
  success: boolean;
  results: UserType;
};
