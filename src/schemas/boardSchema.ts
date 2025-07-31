import { z } from "zod";

const boardSchema = z.object({
  name: z
    .string()
    .nonempty("Name required")
    .min(3, "Name too short")
    .max(50, "Name require 50+ characters"),
});

export default boardSchema;
