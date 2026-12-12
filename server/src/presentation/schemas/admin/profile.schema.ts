import { z } from "zod";
import { fullName, phone } from "../base.schema.ts";

export const updateAdminProfileSchema = z.object({
  fullName,
  phone,
});

