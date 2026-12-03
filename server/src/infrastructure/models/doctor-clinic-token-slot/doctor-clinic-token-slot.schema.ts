import { Schema } from "mongoose";
import type { IDoctorClinicTokenSlot } from "./doctor-clinic-token-slot.types.ts";
import { TOKEN_SLOT_STATUS } from "../../../domain/constants/status.constants.ts";

export const DoctorClinicTokenSlotSchema = new Schema<IDoctorClinicTokenSlot>(
  {
    doctorClinicTokenId: {
      type: Schema.Types.ObjectId,
      ref: "DoctorClinicToken",
      required: true,
      index: true,
    },
    patientId: {
      type: Schema.Types.ObjectId,
      ref: "Patient",
      default: null,
      index: true,
    },
    tokenNumber: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      enum: TOKEN_SLOT_STATUS,
      required: true,
      default: "AVAILABLE",
      index: true,
    },
    heldUntil: {
      type: Date,
      default: null,
      index: true,
    },
    appointmentId: {
      type: Schema.Types.ObjectId,
      ref: "Appointment",
      default: null,
    },
    paymentId: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

DoctorClinicTokenSlotSchema.index(
  { doctorClinicTokenId: 1, tokenNumber: 1 },
  { unique: true },
);

DoctorClinicTokenSlotSchema.index({ status: 1, heldUntil: 1 });
