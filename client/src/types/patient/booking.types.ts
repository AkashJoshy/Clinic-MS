import type { Shift } from "../doctor/schedule/schedule.types";
import type { ServiceMode } from "../shared/common/common.types";
import type {
  AppointmentConfirmationData,
  ReservedTokenData,
} from "./appointment/patient-appointment.types";
import type { PatientProfile } from "./profile/profile.types";

export interface BookingDoctorClinic {
  id: string;
  clinicId?: string;
  name: string;
  mode: ServiceMode;
  consultationFee: number;
  timeZone?: string;
  isActive?: boolean;
  status?: string;
  address?: string;
}

export interface BookingDoctorClinicOptions {
  id: string | null;
  clinicId: string | null;
  doctorId: string | null;
  mode: ServiceMode;
  consultationFee: number;
  timeZone: string;
  isActive: boolean;
}

export interface DoctorClinicAvailabilityItem {
  date: string;
  dayOfWeek: string;
  isAvailable: boolean;
  shiftsCount: number;
}

export interface BookingDoctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  department: string;
  experience: number;
  rating: number;
  reviewCount: number;
  hospital: string;
  location: string;
  image: string;
  about: string;
  onlineFee: number;
  offlineFee: number;
  availableDateIndices: number[];
  timeSlots: string[];
  clinics: BookingDoctorClinic[];
}

export interface UpcomingBookingDate {
  dateStr: string;
  dayName: string;
  dayNumber: number;
  monthName: string;
  formattedFull: string;
  isToday: boolean;
  isTomorrow: boolean;
}

export interface BookingData {
  departmentId: string | null;
  changeDepartment: (id: string) => void;
  doctorId: string | null;
  changeDoctor: (id: string) => void;
  reason: string;
  date: string;
  time: string;
  notes: string;
}

export const COMMON_VISIT_REASONS = [
  "General Consultation",
  "Follow-up Review",
  "Routine Health Check",
  "Symptom Assessment",
  "Prescription Refill",
];

export interface BookingConfirmationViewProps {
  confirmation: AppointmentConfirmationData;
  doctor: BookingDoctor;
  onBookAnother: () => void;
  onGoToMyBookings: () => void;
  primaryColor?: string;
}

export interface DoctorSelectionStepProps {
  doctors: BookingDoctor[];
  selectedDoctorId: string | null;
  onSelectDoctor: (doctorId: string) => void;
  isLoading?: boolean;
  primaryColor?: string;
  isSingleDoctorView?: boolean;
  onClearDoctor?: () => void;
}

export interface PatientSelectionStepProps {
  patients: PatientProfile[];
  activePatient: PatientProfile | null;
  selectedPatientId: string | null;
  onSelectPatient: (patientId: string) => void;
  primaryColor?: string;
}

export interface ClinicSelectionStepProps {
  doctor: BookingDoctor;
  selectedClinicId: string | null;
  onSelectClinic: (clinicId: string) => void;
  primaryColor?: string;
}

export interface ConsultationModeStepProps {
  doctorName: string;
  doctorClinic: BookingDoctorClinicOptions[];
  selectedClinic?: BookingDoctorClinic | null;
  mode: ServiceMode | null;
  onSelectMode: (mode: ServiceMode) => void;
  primaryColor?: string;
}

export interface DateTimeSelectionStepProps {
  doctor: BookingDoctor;
  upcomingDates: UpcomingBookingDate[];
  availabilityData: DoctorClinicAvailabilityItem[];
  isLoading: boolean;
  selectedDate: string | null;
  shifts: Shift[];
  selectedTimeSlot: string | null;
  onSelectDate: (dateStr: string) => void;
  onSelectTimeSlot: (slot: string) => void;
  totalTokenNumber?: string;
  primaryColor?: string;
}

export interface ConsultationDetailsStepProps {
  visitReason: string;
  patientNotes: string;
  onSelectReason: (reason: string) => void;
  onChangeNotes: (notes: string) => void;
  primaryColor?: string;
}

export interface AppointmentSummaryCardProps {
  doctor: BookingDoctor | null;
  selectedClinic?: BookingDoctorClinic | null;
  consultationMode: ServiceMode | null;
  selectedDate: string | null;
  visitReason: string;
  upcomingDates: UpcomingBookingDate[];
  consultationFee: number;
  totalPayableFee: number;
  reservedToken: ReservedTokenData | null;
  isTokenExpired: boolean;
  countdownSeconds: number;
  isReservingToken: boolean;
  isCreatingOrder: boolean;
  isVerifyingPayment: boolean;
  onReserveToken: () => void;
  onProceedToPayment: () => void;
  onCancelReservation: () => void;
  primaryColor?: string;
}
