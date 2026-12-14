import type { PatientAppointmentDetails } from "@/types/patient/patient-appointment.types";
import type { PaymentStatus } from "@/types/patient/patient-payment.types";
import type { PaginatedData, ServiceMode } from "@/types/shared/common.types";

export interface DoctorAppointment {
  id: string | null;
  appointmentNumber: string;
  patientId: string | null;
  doctorId: string | null;
  clinicId: string | null;
  doctorClinicId: string | null;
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
  patientName?: string;
  patientNumber?: string;
  patientProfilePicture?: string;
  patientGender?: string;
  patientRelation?: string;
  clinicName?: string;
}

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

export interface DoctorAppointmentListProps {
  appointments: DoctorAppointment[];
  isLoading: boolean;
  isError: boolean;
  hasActiveFilters: boolean;
  isDark: boolean;
  onClearFilters: () => void;
  onRetry: () => void;
}

export interface DoctorAppointmentEmptyStateProps {
  hasActiveFilters: boolean;
  isError?: boolean;
  isDark: boolean;
  onClearFilters: () => void;
  onRetry?: () => void;
}

export interface DoctorAppointmentCardProps {
  appointment: DoctorAppointment;
  isDark: boolean;
  index?: number;
}

export type ActiveDialog = "confirm" | "reject" | "cancel" | null;

export interface DoctorAppointmentActionsProps {
  appointmentId: string | null;
  appointmentNumber: string;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
  isDark: boolean;
  variant?: "card" | "detail";
  onActionSuccess?: () => void;
}

export interface DoctorAppointmentDetailsGenericProps {
  appointment: PatientAppointmentDetails;
  isDark: boolean;
}

export type DoctorAppointmentFilterStatus =
  | "ALL"
  | "CONFIRMED"
  | "PENDING"
  | "COMPLETED"
  | "CANCELLED"
  | "EXPIRED";

export interface GetDoctorAppointmentsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: DoctorAppointmentFilterStatus;
}

export type DoctorAppointmentsResponse = PaginatedData<DoctorAppointment> & {
  statusCounts: {
    all: number;
    confirmed: number;
    pending: number;
    completed: number;
    cancelled: number;
    expired: number;
  };
};
