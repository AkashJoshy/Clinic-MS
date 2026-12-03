import type mongoose from "mongoose";
import type { Document } from "mongoose";
import type { TokenSlotStatus } from "../../../domain/types/doctor-clinic-token-slot.types.ts";

export interface IDoctorClinicTokenSlot extends Document {
  doctorClinicTokenId: mongoose.Types.ObjectId | null;
  patientId: mongoose.Types.ObjectId | null;
  tokenNumber: number;
  status: TokenSlotStatus;
  heldUntil: Date | null;
  appointmentId: mongoose.Types.ObjectId | null;
  paymentId: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}
