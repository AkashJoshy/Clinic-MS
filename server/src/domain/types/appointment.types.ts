import type { ServiceMode } from "./shared.types.ts";

export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW"
  | "EXPIRED"
  | "PENDING_PAYMENT"
  | "PENDING_CONFIRMATION";

export type AppointmentPaymentStatus =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "REFUNDED";

export type AppointmentPaymentSource =
  | "WALLET"
  | "RAZORPAY"
  | "BANK_TRANSFER"
  | "SYSTEM";

export interface AppointmentProps {
  id: string | null;
  appointmentNumber: string;
  patientId: string;
  doctorId: string;
  clinicId: string;
  doctorClinicId: string;
  doctorClinicTokenId: string | null;
  doctorClinicTokenSlotId: string | null;
  tokenNumber: number;
  date: string;
  mode: ServiceMode;
  consultationFee: number;
  currency: string;
  status: AppointmentStatus;
  paymentStatus: AppointmentPaymentStatus;
  paymentSource: AppointmentPaymentSource;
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
