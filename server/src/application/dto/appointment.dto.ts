import type {
  AppointmentPaymentSource,
  AppointmentPaymentStatus,
  AppointmentStatus,
} from "../../domain/types/appointment.types.ts";
import type { BasePatient } from "../../domain/types/patient.types.ts";
import type { ServiceMode } from "../../domain/types/shared.types.ts";
import type { SafeClinic } from "./clinic.dto.ts";
import type { SafeDoctorClinic } from "./doctor-clinic.dto.ts";
import type { SafeDoctor } from "./doctor.dto.ts";
import type { PaginatedResponseDto } from "./shared.dto.ts";

export interface HoldAppointmentDto {
  doctorId: string;
  doctorClinicId: string;
  patientId: string;
  date: string;
  mode: ServiceMode;
  reason?: string;
  notes?: string;
}

export interface HoldAppointmentResponseDto {
  tokenNumber: number;
  expiresAt: Date;
  expirySeconds: number;
  fee: number;
  doctorClinicId: string;
  date: string;
  patientId: string;
  patientName: string;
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
  status: AppointmentStatus
  paymentId: string;
  orderId: string;
}

export type PatientAppointmentFilterStatus =
  | "ALL"
  | "PENDING"
  | "EXPIRED"
  | "CANCELLED";

export interface GetPatientAppointmentsQueryDto {
  userId: string;
  page: number;
  limit?: number | undefined;
  search?: string | undefined;
  status?: PatientAppointmentFilterStatus | undefined;
}

export interface PatientAppointmentDto {
  id: string | null;
  appointmentNumber: string;
  patientId: BasePatient["id"];
  doctorId: SafeDoctor["id"];
  clinicId: SafeClinic["id"];
  doctorClinicId: SafeDoctorClinic["id"];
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

export type PatientAppointmentResponseDto =
  PaginatedResponseDto<PatientAppointmentDto> & {
    statusCounts: {
      all: number;
      pending: number;
      cancelled: number;
      expired: number;
    };
  };

export interface PatientAppointmentDetailsResponseDto
  extends PatientAppointmentDto {
  doctorExperienceYears?: number | undefined;
  doctorAverageRating?: number | undefined;
  doctorTotalReviews?: number | undefined;
  doctorGender?: string | undefined;
  clinicAbout?: string | undefined;
  clinicAltPhone?: string | null | undefined;
  patientNumber?: string | undefined;
  patientGender?: string | undefined;
  patientRelation?: string | undefined;
  slotHeldUntil?: Date | null | undefined;
}

export type DoctorAppointmentFilterStatus =
  | "ALL"
  | "CONFIRMED"
  | "PENDING"
  | "COMPLETED"
  | "CANCELLED"
  | "EXPIRED"
  | "NO_SHOW";

export interface GetDoctorAppointmentsQueryDto {
  userId: string;
  page: number;
  limit?: number | undefined;
  search?: string | undefined;
  status?: DoctorAppointmentFilterStatus | undefined;
}

export interface DoctorAppointmentDto {
  id: string | null;
  appointmentNumber: string;
  patientId: BasePatient["id"];
  doctorId: SafeDoctor["id"];
  clinicId: SafeClinic["id"];
  doctorClinicId: SafeDoctorClinic["id"];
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
  patientName?: string | undefined;
  patientNumber?: string | undefined;
  patientProfilePicture?: string | undefined;
  patientGender?: string | undefined;
  patientRelation?: string | undefined;
  clinicName?: string | undefined;
}

export type DoctorAppointmentResponseDto =
  PaginatedResponseDto<DoctorAppointmentDto> & {
    statusCounts: {
      all: number;
      confirmed: number;
      pending: number;
      completed: number;
      cancelled: number;
      expired: number;
    };
  };

  export interface AppointmentListOptionsDto {
  includePatients?: boolean;
  includeDoctors?: boolean;
  includeClinics?: boolean;
}
