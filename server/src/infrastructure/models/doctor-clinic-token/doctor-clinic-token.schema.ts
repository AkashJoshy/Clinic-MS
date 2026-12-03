import { Schema } from "mongoose";
import type { IDoctorClinicToken } from "./doctor-clinic-token.types.ts";

export const DoctorClinicTokenSchema = new Schema<IDoctorClinicToken>(
  {
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
      index: true,
    },
    doctorClinicId: {
      type: Schema.Types.ObjectId,
      ref: "DoctorClinic",
      required: true,
      index: true,
    },
    clinicId: {
      type: Schema.Types.ObjectId,
      ref: "Clinic",
      required: true,
      index: true,
    },
    date: {
      type: String,
      required: true,
      index: true,
    },
    lastTokenNumber: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    maxTokenNumber: {
      type: Number,
      required: true,
      default: 20,
      min: 1,
    },
  },
  {
    timestamps: true,
  },
);

DoctorClinicTokenSchema.index({ doctorClinicId: 1, date: 1 }, { unique: true });

DoctorClinicTokenSchema.index({ doctorId: 1, date: 1 });
DoctorClinicTokenSchema.index({ clinicId: 1, date: 1 });
