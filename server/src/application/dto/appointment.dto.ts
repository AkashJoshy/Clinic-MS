import type { ServiceMode } from "../../domain/types/shared.types.ts";

export interface HoldAppointmentDto {
  doctorId: string
  doctorClinicId: string;
  patientId: string
  date: string;
  mode: ServiceMode;
  reason?: string
  notes?: string
}

export interface HoldAppointmentResponseDto {
  tokenNumber: number
  expiresAt: Date
  expirySeconds: number
  fee: number
  doctorClinicId: string
  date: string;
  patientId: string
  patientName: string
  [key: string]: any;
}

export interface CreateAppointmentDto {
  doctorId?: string | undefined;
  doctorClinicId: string;
  patientId?: string | undefined;
  reservationId?: string | undefined;
  tokenNumber?: string | undefined;
  date: string;
  timeSlot?: string | undefined;
  mode?: ServiceMode | string | undefined;
  reason?: string | undefined;
  notes?: string | undefined;
  paymentId?: string | undefined;
  [key: string]: any;
}

export interface CreateAppointmentResponseDto {
  appointmentId?: string | undefined;
  tokenNumber?: string | undefined;
  status?: string | undefined;
  paymentId?: string | undefined;
  [key: string]: any;
}

export interface CreateAppointmentOrderDto {
  userId: string;
  doctorId: string;
  doctorClinicId?: string | undefined;
  patientId?: string | undefined;
  date?: string | undefined;
  tokenNumber: string | number;
  mode?: ServiceMode | undefined;
  reason?: string | undefined;
  notes?: string | undefined;
  amount: number;
  currency?: string | undefined;
}

export interface CreateAppointmentOrderResponseDto {
  orderId: string;
  amount: number;
  currency: "INR";
  status: string;
}

export interface VerifyAppointmentPaymentDto {
  userId: string;
  tokenNumber: string | number;
  doctorId: string;
  doctorClinicId?: string | undefined;
  patientId?: string | undefined;
  date?: string | undefined;
  mode?: ServiceMode | undefined;
  reason?: string | undefined;
  notes?: string | undefined;
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
  status: "SUCCESS" | "FAILED";
}

export interface VerifyAppointmentPaymentResponseDto {
  appointmentId: string | null;
  tokenNumber: number | string;
  status: "CONFIRMED" | "FAILED";
  paymentId: string;
  orderId: string;
}
