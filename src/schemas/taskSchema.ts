import { z } from "zod";

const taskSchema = z.object({
  title: z
    .string()
    .nonempty("Title is required")
    .min(3, "Title too short")
    .max(50, "Title too long"),
  description: z
    .string()
    .nonempty("Description is required")
    .min(4, "Description too short")
    .max(150, "Description too long"),
  subtasks: z.array(
    z.object({
      title: z
        .string()
        .nonempty("Title is required")
        .min(1, "Title too short")
        .max(30, "Title too long"),
    })
  ),
});

export default taskSchema;
