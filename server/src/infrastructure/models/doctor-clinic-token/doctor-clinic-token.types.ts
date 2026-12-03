import type mongoose from "mongoose";
import type { Document } from "mongoose";

export interface IDoctorClinicToken extends Document {
  doctorId: mongoose.Types.ObjectId | null;
  doctorClinicId: mongoose.Types.ObjectId | null;
  clinicId: mongoose.Types.ObjectId | null;
  date: string;
  lastTokenNumber: number;
  maxTokenNumber: number;
  createdAt: Date | null;
  updatedAt: Date | null;
}
