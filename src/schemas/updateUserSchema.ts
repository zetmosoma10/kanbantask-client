import { z } from "zod";

const updateUserSchema = z.object({
  firstName: z
    .string()
    .nonempty("FirstName required")
    .max(255, "FirstName too long"),
  lastName: z
    .string()
    .nonempty("LastName required")
    .max(255, "LastName too long"),
  email: z.string().nonempty("Email required").email(),
  joined: z.string(),
});

export default updateUserSchema;
