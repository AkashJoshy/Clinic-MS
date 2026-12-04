import type { Clinic } from "./clinic";
import type { PaginatedData, ServiceMode } from "./common";
import type { Doctor } from "./doctor";
import type { DoctorClinic } from "./doctor-clinic";
import type { Patient } from "./patient";

export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW"
  | "EXPIRED";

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

export type Appointment = {
  id: string | null;
  appointmentNumber: string;
  patientId: Patient["id"];
  doctorId: Doctor["id"];
  clinicId: Clinic["id"];
  doctorClinicId: DoctorClinic["id"];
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
  doctorName?: string | undefined;
  doctorSpecialization?: string | undefined;
  doctorProfilePicture?: string | undefined;
  clinicName?: string | undefined;
  patientName?: string | undefined;
}

export type PatientAppointmentsResponse = PaginatedData<Appointment> & {
  statusCounts: {
    all: number;
    pending: number;
    cancelled: number;
    expired: number;
  };
};
