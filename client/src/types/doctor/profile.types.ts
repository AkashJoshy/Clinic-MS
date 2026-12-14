import type { ConsulationDetailsSchema } from "@/schemas/doctor/doctor.schema";
import type {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";
import type { PlainUrl } from "../shared/common.types";
import type { DoctorClinic } from "./doctor-clinic.types";
import type { Doctor } from "./doctor.types";
import type { BaseAddress } from "../patient/patient.types";
import type { Clinic } from "./clinic.types";
import type { RouteRoleProps } from "../shared/auth.types";
import type { DepartmentData } from "../admin/department.types";

export interface ConsultationDetailsProps {
  details: ConsulationDetailsSchema;
  isEditing: boolean;
  primaryColor: string;
  primaryStyle: React.CSSProperties;
  fieldClasses: string;
  errors: FieldErrors<ConsulationDetailsSchema>;
  register: UseFormRegister<ConsulationDetailsSchema>;
  watch: UseFormWatch<ConsulationDetailsSchema>;
  setValue: UseFormSetValue<ConsulationDetailsSchema>;
  consultationTypeIcon: React.ElementType;
  isDark: boolean;
}

type DoctorProfile = NonNullable<
  ReturnType<typeof import("@/store").useAuthStore.getState>["doctor"]
>;

type DoctorClinicDetails = NonNullable<
  DoctorProfile["doctorClinicDetails"]
>[number];

export interface DoctorAddressDetailsProps {
  doctorProfile: DoctorProfile;
  clinicDetails: DoctorClinicDetails;
  isDark: boolean;
}

export type DoctorProfileData = {
  address: BaseAddress | null;

  clinic: Pick<Clinic, "id" | "name" | "about" | "location"> & {
    clinicAddress: BaseAddress | null;
  };

  department: Pick<DepartmentData, "id" | "name"> | null;

  doctor: Omit<
    Doctor,
    | "reviewedAt"
    | "reviewedMessage"
    | "registrationDoc"
    | "medicalLicenceDoc"
    | "profilePicture"
    | "subscription"
  > & {
    registrationDoc: PlainUrl;
    medicalLicenceDoc: PlainUrl;
    profilePicture: PlainUrl;
  };

  doctorClinic: Pick<
    DoctorClinic,
    | "id"
    | "mode"
    | "consultationFee"
    | "weeklySchedule"
    | "exceptions"
    | "updatedAt"
    | "slotRules"
    | "timeZone"
    | "isActive"
  >;
};




