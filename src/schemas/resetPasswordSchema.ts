import registerSchema from "./registerSchema";

const resetPasswordSchema = registerSchema
  .pick({
    password: true,
    confirmPassword: true,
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

export default resetPasswordSchema;
