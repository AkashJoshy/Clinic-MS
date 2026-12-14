import type { Clinic } from "../doctor/clinic.types";
import type { Doctor } from "../doctor/doctor.types";
import type { DoctorClinic } from "../doctor/doctor-clinic.types";
import type { PaginatedData, ServiceMode } from "../shared/common.types";
import type { Patient } from "./patient.types";
import type { Wallet } from "../shared/wallet.types";
import type { AppointmentPaymentSource, AppointmentPaymentStatus, AppointmentStatus } from "../doctor/appointment.types";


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
};

export type PatientAppointmentsResponse = PaginatedData<Appointment> & {
  statusCounts: {
    all: number;
    pending: number;
    cancelled: number;
    expired: number;
  };
};

export interface AppointmentJoinMeetCardProps {
  appointment: {
    date: string | Date;
    meetingLink?: string | null;
  };
}

export interface AppointmentJoinMeetCardComponentProps extends AppointmentJoinMeetCardProps {
  isDark: boolean;
}

export interface AppointmentActivityLogProps {
  appointment: PatientAppointmentDetails;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  tone: "neutral" | "success" | "danger" | "warning";
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export interface AppointmentCancelDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  appointmentNumber: string;
  onConfirmCancel: (reason: string) => void;
}

export interface AppointmentDoctorClinicCardProps {
  appointment: PatientAppointmentDetails;
}

export interface AppointmentHeaderBannerProps {
  appointment: PatientAppointmentDetails;
  onReschedule: () => void;
  onCancelClick: () => void;
}





export type StepState = "completed" | "current" | "upcoming" | "error";

export interface RoadmapStep {
  id: string;
  title: string;
  subtitle: string;
  timestamp: string | null;
  state: StepState;
  statusTag: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export interface AppointmentListProps {
  appointments: Appointment[];
  isLoading: boolean;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export interface PatientAppointmentDetails {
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
  cancelledAt: string | Date | null;
  cancellationReason: string | null;
  completedAt: string | Date | null;
  createdAt: string | Date | null;
  updatedAt: string | Date | null;
  doctorName?: string;
  doctorSpecialization?: string;
  doctorProfilePicture?: string;
  doctorExperienceYears?: number;
  doctorAverageRating?: number;
  doctorTotalReviews?: number;
  doctorGender?: string;
  clinicName?: string;
  clinicAbout?: string;
  clinicAltPhone?: string | null;
  patientName?: string;
  patientNumber?: string;
  patientGender?: string;
  patientRelation?: string;
  slotHeldUntil?: string | Date | null;
  timeSlot?: string;
}

export interface ReserveAppointmentTokenDto {
  doctorId: string;
  doctorClinicId: string;
  date: string;
  patientId: string;
  mode: ServiceMode;
  reason?: string;
  notes?: string;
}

export interface ReservedTokenData {
  tokenNumber: string;
  expiresAt: string;
  expirySeconds: number;
  fee: number;
  mode: ServiceMode;
  doctorClinicId: string;
  patientId: string;
  doctorName?: string;
  patientName?: string;
}

export interface CreateAppointmentPaymentOrderDto {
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

export interface AppointmentPaymentOrderData {
  orderId: string;
  amount: number;
  currency: string;
  status: string;
}

export interface VerifyAppointmentPaymentDto {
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

export interface AppointmentConfirmationData {
  appointmentId: string;
  tokenNumber: string;
  doctorName: string;
  specialization: string;
  clinicName?: string;
  date: string;
  mode: ServiceMode;
  fee: number;
  paymentId: string;
  status: AppointmentStatus;
  bookingTime: string;
}

export type PatientAppointmentFilterStatus =
  | "ALL"
  | "PENDING"
  | "EXPIRED"
  | "CANCELLED";

export interface GetPatientAppointmentsQueryParams {
  search?: string | undefined;
  status?: PatientAppointmentFilterStatus | undefined;
  limit?: number | undefined;
  page?: number | undefined;
}

export interface AppointmentEmptyStateProps {
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}
