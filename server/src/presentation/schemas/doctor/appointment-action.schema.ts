import { z } from "zod";

export const appointmentReasonSchema = z.object({
  reason: z
    .string()
    .trim()
    .max(500, "Reason must be 500 characters or less")
    .optional(),
});
