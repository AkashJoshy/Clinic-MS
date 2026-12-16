import type { DoctorClinic } from "../doctor-clinic.types";
import type { Doctor } from "../doctor.types";

export type DoctorProffesionalPayload = Pick<
  Doctor,
  | "id"
  | "bio"
  | "gender"
  | "experienceYears"
  | "languages"
  | "qualification"
  | "specialization"
  | "licenceNumber"
> & { userId: string };

export type DoctorConsultationPayload = Pick<
  DoctorClinic,
  | "consultationFee"
  | "isActive"
  | "clinicId"
  | "id"
  | "doctorId"
  | "mode"
  | "timeZone"
> & { userId: string };

export interface DoctorPersonalPayload {
  displayName: string;
  acceptNewPatients: boolean;
  emergencyContactPhone: string;
  publicProfileVisible: boolean;
  section: "PROFILE_INFO";
}

