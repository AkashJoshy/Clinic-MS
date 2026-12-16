import type { ServiceMode } from "@/types/shared/common/common.types";
import type { Wallet } from "@/types/shared/wallet/wallet.types";
import type { PatientAppointmentFilterStatus } from "./patient-appointment.types";

export interface CreateAppointmentPaymentOrderPayload {
  tokenNumber: string | number;
  doctorId: string;
  doctorClinicId?: string;
  patientId?: string;
  date?: string;
  mode?: ServiceMode;
  reason?: string;
  notes?: string;
  amount: number;
  currency: Wallet["currency"];
}

export interface VerifyAppointmentPaymentPayload {
  tokenNumber: string | number;
  doctorId: string;
  doctorClinicId?: string;
  patientId?: string;
  date?: string;
  mode?: ServiceMode;
  reason?: string;
  notes?: string;
  orderDetails: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
  };
  status: "SUCCESS" | "FAILED";
}

export interface ReserveAppointmentTokenPayload {
  doctorId: string;
  doctorClinicId: string;
  date: string;
  patientId: string;
  mode: ServiceMode;
  reason?: string;
  notes?: string;
}

export interface GetPatientAppointmentsQueryParams {
  search?: string | undefined;
  status?: PatientAppointmentFilterStatus | undefined;
  limit?: number | undefined;
  page?: number | undefined;
}
