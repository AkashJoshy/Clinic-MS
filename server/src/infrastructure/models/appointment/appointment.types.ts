import type mongoose from "mongoose";
import type { Document } from "mongoose";
import type {
  AppointmentPaymentSource,
  AppointmentPaymentStatus,
  AppointmentStatus,
} from "../../../domain/types/appointment.types.ts";
import type { ServiceMode } from "../../../domain/types/shared.types.ts";

export interface IAppointment extends Document {
  appointmentNumber: string;
  patientId: mongoose.Types.ObjectId;
  doctorId: mongoose.Types.ObjectId;
  clinicId: mongoose.Types.ObjectId;
  doctorClinicId: mongoose.Types.ObjectId;
  doctorClinicTokenId: mongoose.Types.ObjectId | null;
  doctorClinicTokenSlotId: mongoose.Types.ObjectId | null;
  tokenNumber: number;
  date: string;
  mode: ServiceMode;
  consultationFee: number;
  currency: string;
  status: AppointmentStatus;
  paymentStatus: AppointmentPaymentStatus;
  paymentSource: AppointmentPaymentSource,
  orderId: string | null;
  paymentId: string | null;
  reason: string | null;
  notes: string | null;
  cancelledAt: Date | null;
  cancellationReason: string | null;
  completedAt: Date | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}
