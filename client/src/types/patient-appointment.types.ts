import type { Clinic } from "./clinic";
import type { PaginatedData, ServiceMode } from "./common";
import type { Doctor } from "./doctor";
import type { DoctorClinic } from "./doctor-clinic";
import type { Patient, PatientAppointmentDetails } from "./patient";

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

export interface AppointmentCardProps {
  appointment: PatientAppointmentDetails;
  index?: number;
}


export interface AppointmentRoadmapProps {
  appointment: PatientAppointmentDetails;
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

// interface AppointmentCardProps {
//   appointment: Appointment;
//   index?: number;
// }