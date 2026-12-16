import type { User } from "../shared/user.types";
import type { BaseAddress, Gender } from "../patient/patient.types";
import type {
  ApprovalStatus,
  AccountStatus,
  PlainUrl,
  VerifyPlainUrl,
} from "../shared/common/common.types";
import type { DoctorClinic } from "./doctor-clinic.types";
import type { Clinic } from "./clinic.types";
import type { AdminDoctorInfo } from "../admin/doctor/doctor.types";
import type { Subscription } from "./subscription/doctor-subscription.types";
import type { DepartmentData } from "../admin/department/department.types";

export interface Doctor {
  id: string | null;
  userId: string | null;
  displayName: string;
  doctorCode: string;
  profilePicture: PlainUrl;
  bio: string | null;
  languages: string[];
  gender: Gender;
  departmentId: string;
  specialization: string;
  qualification: string;
  experienceYears: number;
  licenceNumber: string;
  averageRating: number;
  totalReviews: number;
  registrationDoc: VerifyPlainUrl;
  medicalLicenceDoc: VerifyPlainUrl;
  status: DoctorStatus;
  subscription: Subscription;
  reviewedAt: Date | null;
  reviewedMessage: string | null;
  reviewedReason: string | null;
  fieldsToReupload: string[];
  createdAt: string | null;
  updatedAt: string | null;
}

export type Certificate = {
  url: string;
  publicId: string;
};

export interface UpdateDoctorStatusDto {
  doctorId: string;
  status: ApprovalStatus | AccountStatus;
  reviewedAt: Date;
  reviewMessage?: string;
}

export interface RejectedDoctor extends Omit<
  Doctor,
  "userId" | "subscription"
> {
  reviewedReason: string | null;
}

type PublicUser = Omit<
  User,
  | "password"
  | "phone"
  | "email"
  | "role"
  | "isEmailVerified"
  | "isBlocked"
  | "isActive"
  | "isTwoFactorenabled"
  | "createdAt"
  | "updatedAt"
>;

export type DoctorStatus = ApprovalStatus | "SUSPENDED";

export type DoctorDetails = DoctorClinic & {
  user: PublicUser | null;
};

export type BasicDoctorInfo = {
  user: Pick<User, "email" | "phone" | "isActive" | "isBlocked"> | null;
  doctor: Omit<
    Doctor,
    | "userId"
    | "profilePicture"
    | "registrationDoc"
    | "medicalLicenceDoc"
    | "fieldsToReupload"
    | "subscription"
  >;
  doctorClinic: Pick<
    DoctorClinic,
    | "id"
    | "mode"
    | "consultationFee"
    | "weeklySchedule"
    | "slotRules"
    | "exceptions"
    | "timeZone"
    | "isActive"
    | "updatedAt"
  >[];
  department: Pick<DepartmentData, "id" | "name"> | null;
};

export type DoctorInfo = Omit<BasicDoctorInfo, "doctorClinic"> & {
  doctor: BasicDoctorInfo["doctor"] & {
    profilePicture: PlainUrl;
  };
  doctorClinicDetails: (BasicDoctorInfo["doctorClinic"][number] & {
    clinic: Pick<
      Clinic,
      | "id"
      | "name"
      | "about"
      | "location"
      | "status"
      | "establishmentLicenceDoc"
      | "registrationDoc"
    > | null;
    clinicAddress: BaseAddress | null;
  })[];
};

export type DoctorCompleteInfo = AdminDoctorInfo;

type DoctorClinicCard = Pick<
  DoctorClinic,
  "consultationFee" | "mode" | "isActive"
>;

export interface FieldConfig {
  name: string;
  label: string;
  description?: string;
  type?: string;
  placeholder: string;
  accept?: string;
  icon: React.ComponentType<{ className?: string }>;
  required?: boolean;
}

export interface FormState {
  fullName?: string;
  licenseNumber?: string;
  specialty?: string;
  email?: string;
  phone?: string;
  reason?: string;
}

export interface DoctorPublicHeaderProps {
  websiteName: string;
  primaryColor: string;
}
