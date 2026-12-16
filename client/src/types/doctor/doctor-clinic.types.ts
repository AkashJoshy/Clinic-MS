import type {
  FieldError,
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
  UseFormReset,
  UseFormSetValue,
  UseFormTrigger,
  UseFormWatch,
} from "react-hook-form";
import type { Doctor, DoctorInfo } from "./doctor.types";
import type { ScheduleFormSchemaFormData } from "@/schemas/doctor/doctor.schema";
import type {
  ApprovalStatus,
  DayOfWeek,
  PlainUrl,
  ServiceMode,
  SessionStatus,
  VerifyPlainUrl,
} from "../shared/common/common.types";
import type { AdminDoctorInfo } from "../admin/doctor/doctor.types";
import type { ClinicCard } from "./clinic.types";
import type {
  ExceptionsData,
  PreviewGeneratedSlotsProps,
  SlotRules,
  SlotsWithDate,
  WeeklySchedule,
} from "./schedule/schedule.types";

export interface DoctorClinic {
  id: string | null;
  doctorId: string | null;
  clinicId: string | null;
  mode: ServiceMode;
  consultationFee: number;
  weeklySchedule: WeeklySchedule[];
  slotRules: SlotRules;
  exceptions: ExceptionsData;
  timeZone: string;
  isActive: boolean;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface Leave {
  id: string | null;
  startDate: Date;
  endDate: Date;
  reason: string;
  isFullDay: boolean;
  startTime: string;
  endTime: string;
  status: ApprovalStatus;
  createdAt: Date | null;
}

export interface DoctorClinicCardProps {
  clinic: ClinicCard;
  doctor: Omit<
    Doctor,
    "registrationDoc" | "medicalLicenceDoc" | "profilePicture"
  > & {
    registrationDoc: VerifyPlainUrl;
  } & {
    medicalLicenceDoc: VerifyPlainUrl;
  } & {
    profilePicture: PlainUrl;
  };
  onViewDocument: (url: string) => void;
  doctorClinic: DoctorClinicCardProps;
  onDocumentAction?: (
    name: string,
    action: "VERIFY" | "REJECT",
    id: string,
    documentRelatedTo: "CLINIC" | "DOCTOR",
    documentField:
      | "registrationDoc"
      | "medicalLicenceDoc"
      | "establishmentLicenceDoc",
    url: string,
  ) => void;
}
