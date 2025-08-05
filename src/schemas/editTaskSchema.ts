import { z } from "zod";

const editTaskSchema = (columnIds?: string[]) =>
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
    column: z
      .string()
      .refine((val) => !columnIds || columnIds.includes(val), {
        message: "Invalid column",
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
