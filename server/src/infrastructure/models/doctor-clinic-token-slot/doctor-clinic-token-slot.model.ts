import { model, type Model } from "mongoose";
import { DoctorClinicTokenSlotSchema } from "./doctor-clinic-token-slot.schema.ts";
import type { IDoctorClinicTokenSlot } from "./doctor-clinic-token-slot.types.ts";
import { MODEL_NAMES } from "../model-names.ts";

export const DoctorClinicTokenSlotModel: Model<IDoctorClinicTokenSlot> =
  model<IDoctorClinicTokenSlot>(
    MODEL_NAMES.DOCTOR_CLINIC_TOKEN_SLOT,
    DoctorClinicTokenSlotSchema,
  );
