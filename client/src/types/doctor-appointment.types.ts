import type { PaginatedData, ServiceMode } from "./common";
import type { PatientAppointmentDetails } from "./patient";
import type {
  AppointmentCardProps,
  AppointmentPaymentSource,
  AppointmentPaymentStatus,
  AppointmentStatus,
} from "./patient-appointment.types";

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

export interface DoctorAppointmentListProps {
  appointments: DoctorAppointment[];
  isLoading: boolean;
  isError: boolean;
  hasActiveFilters: boolean;
  isDark: boolean;
  onClearFilters: () => void;
  onRetry: () => void;
}

export interface DoctorAppointmentCardProps {
  appointment: DoctorAppointment;
  isDark: boolean;
  index?: number;
}

export interface DoctorAppointmentDetailsGenericProps {
  appointment: PatientAppointmentDetails;
  isDark: boolean;
}

export interface AppointmentSchedulePatientCardProps extends AppointmentCardProps {
  isDark: boolean;
}

export interface AppointmentPatientCardProps extends AppointmentSchedulePatientCardProps {}

export interface AppointmentDoctorClinicCardComponentProps extends AppointmentSchedulePatientCardProps {}

export interface AppointmentPaymentCardProps extends AppointmentSchedulePatientCardProps {}
