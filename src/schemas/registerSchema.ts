import { z } from "zod";

const registerSchema = z
  .object({
    firstName: z
      .string()
      .nonempty("FirstName required")
      .min(3, "FirstName too short")
      .max(50, "FirstName require 50+ characters"),
    lastName: z
      .string()
      .nonempty("LastName required")
      .min(3, "LastName too short")
      .max(50, "LastName require 50+ characters"),
    email: z.string().nonempty("Email required").email(),
    password: z
      .string()
      .nonempty("Password required")
      .min(4, "Password too short")
      .max(100, "Password require 100+ characters"),
    confirmPassword: z.string().nonempty("ConfirmPassword required"),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords do not match",
        path: ["confirmPassword"],
      });
    }
  });

export default registerSchema;
