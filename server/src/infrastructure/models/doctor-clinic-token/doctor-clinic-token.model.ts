import { model, type Model } from "mongoose";
import { DoctorClinicTokenSchema } from "./doctor-clinic-token.schema.ts";
import type { IDoctorClinicToken } from "./doctor-clinic-token.types.ts";
import { MODEL_NAMES } from "../model-names.ts";

export const DoctorClinicTokenModel: Model<IDoctorClinicToken> =
  model<IDoctorClinicToken>(
    MODEL_NAMES.DOCTOR_CLINIC_TOKEN,
    DoctorClinicTokenSchema,
  );
