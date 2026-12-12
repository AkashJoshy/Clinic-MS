import { z } from "zod";
import {
  fullName as fullNameSchema,
  phone as phoneSchema,
} from "@/schemas/base.schema";

export const adminUserDetailsSchema = z.object({
  fullName: fullNameSchema,
  phone: phoneSchema,
});

