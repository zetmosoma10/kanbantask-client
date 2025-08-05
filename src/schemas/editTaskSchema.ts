import { z } from "zod";

const editTaskSchema = (status?: string[]) =>
  z.object({
    title: z
      .string()
      .nonempty("Title is required")
      .min(3, "Title too short")
      .max(200, "Title too long")
      .optional(),
    description: z
      .string()
      .nonempty("Description is required")
      .min(5, "Description too short")
      .max(300, "Description too long")
      .optional(),
    status: z
      .string()
      .refine((val) => !status || status.includes(val), {
        message: "Invalid status",
      })
      .optional(),
    subtasks: z
      .array(
        z.object({
          title: z
            .string()
            .nonempty("Title is required")
            .min(3, "Title too short")
            .max(50, "Title too long"),
          isCompleted: z.boolean().optional(),
        })
      )
      .optional(),
  });

export default editTaskSchema;
