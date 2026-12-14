import type {
  BasicDoctorInfo,
  Doctor,
  DoctorInfo,
} from "../doctor/doctor.types";
import type { BaseAddress, Gender } from "../patient/patient.types";
import type { RouteRoleProps } from "../shared/auth.types";
import type {
  DoctorClinicContextDto,
  VerifyPlainUrl,
} from "../shared/common.types";

export type DoctorManagementTab = "all" | "pending" | "rejected";

export type DepartmentDoctorFilterDetails = {
  id: string;
  name: string;
};

export interface DoctorFilterState {
  gender: "ALL" | "MALE" | "FEMALE" | "OTHERS" | "PREFER NOT TO SAY";
  department: DepartmentDoctorFilterDetails[];
  sortBy: "NEWEST" | "OLDEST" | "NAME_ASC" | "NAME_DESC";
}

export interface DoctorFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: DoctorFilterState;
  onApplyFilters: (filters: DoctorFilterState) => void;
  departments: DepartmentDoctorFilterDetails[];
  role: RouteRoleProps;
  isDark: boolean;
}

export type AdminDoctorInfo = Omit<
  DoctorInfo,
  "doctorClinicDetails" | "doctor"
> & {
  doctor: DoctorInfo["doctor"] & {
    registrationDoc: VerifyPlainUrl;
    medicalLicenceDoc: VerifyPlainUrl;
  };
  doctorClinicDetails: (Omit<
    DoctorInfo["doctorClinicDetails"][number],
    "clinic" | "clinicAddress"
  > & {
    clinic:
      | (NonNullable<DoctorInfo["doctorClinicDetails"][number]["clinic"]> & {
          registrationDoc: VerifyPlainUrl;
          establishmentLicenceDoc: VerifyPlainUrl;
        })
      | null;
    clinicAddress: BaseAddress | null;
  })[];
  address: BaseAddress | null;
};

export interface DoctorRejectDto {
  doctorId: string;
  rejectedReason: string;
  rejectedMessage: string;
  fields: string[];
}
export type DoctorDetailsCardInfo = {
  user: BasicDoctorInfo["user"] | null;
  department: AdminDoctorInfo["department"] | null;
  doctor: Pick<
    AdminDoctorInfo["doctor"],
    | "status"
    | "displayName"
    | "doctorCode"
    | "gender"
    | "createdAt"
    | "reviewedAt"
    | "reviewedMessage"
    | "departmentId"
    | "id"
    | "profilePicture"
    | "medicalLicenceDoc"
    | "registrationDoc"
  >;
  doctorClinicDetails: Pick<
    AdminDoctorInfo["doctorClinicDetails"][number],
    | "id"
    | "isActive"
    | "clinic"
    | "clinicAddress"
    | "consultationFee"
    | "timeZone"
    | "mode"
  >[];
  address: AdminDoctorInfo["address"] | null;
};

export interface DoctorFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: DoctorFilterState;
  onApplyFilters: (filters: DoctorFilterState) => void;
  isDark: boolean;
}

export type GetAllDoctorsQueryParams = {
  search?: string | undefined;
  gender?: Gender | undefined;
  departmentIds?: string[] | undefined;
  sortBy: string;
  limit: number;
  approvedPage: number;
  pendingPage: number;
  rejectedPage: number;
};

export interface AllDoctorCardProps {
  doctorInfo: DoctorDetailsCardInfo;
  isDark: boolean;
}

export interface DoctorStatusUpdateDto {
  id: string;
  reviewMessage: string;
}

export interface PendingDoctorCardProps {
  doctorInfo: DoctorDetailsCardInfo;
  onApprove: (data: DoctorStatusUpdateDto) => void;
  onReject: (doctor: DoctorDetailsCardInfo) => void;
  setPreviewImage: (doc: string) => void;
  isDark: boolean;
}

export interface RejectedDoctorCardProps {
  doctorInfo: DoctorDetailsCardInfo;
  setPreviewImage: (doc: string) => void;
  onReconsider?: (doctor: DoctorDetailsCardInfo) => void;
  isDark: boolean;
}

type DoctorProfCard = Pick<
  Doctor,
  | "doctorCode"
  | "bio"
  | "displayName"
  | "averageRating"
  | "totalReviews"
  | "status"
> & {
  profilePicture: {
    url: string;
  };
};

export interface DoctorProfileCardProps {
  doctor: DoctorProfCard;
  department: { id: string; name: string } | null;
  isBlocked: boolean;
  role: RouteRoleProps;
}

export interface DoctorContactCardProps {
  email?: string;
  phone?: string;
  languages?: string[];
  address: BaseAddress | null;
  role: RouteRoleProps;
}

type DoctorQualificationCard = Pick<
  Doctor,
  | "id"
  | "status"
  | "specialization"
  | "qualification"
  | "experienceYears"
  | "gender"
  | "createdAt"
> & {
  registrationDoc: VerifyPlainUrl;
} & {
  medicalLicenceDoc: VerifyPlainUrl;
};

export interface DoctorQualificationsCardProps {
  doctor: DoctorQualificationCard;
  role: RouteRoleProps;
  onViewDocument: (url: string) => void;
  formatDate: (date: any) => string;
  onDocumentAction?: (
    name: string,
    status: "VERIFY" | "REJECT",
    id: string,
    documentRelatedTo: "CLINIC" | "DOCTOR",
    documentField:
      | "registrationDoc"
      | "medicalLicenceDoc"
      | "establishmentLicenceDoc",
    url: string,
  ) => void;
}

export type DocField = "registrationDoc" | "establishmentLicenceDoc";

export interface DoctorClinicCardProps {
  doctorClinicDetails: DoctorClinicContextDto[];
  onViewDocument: (url: string) => void;
  onDocumentAction?: (
    name: string,
    action: "VERIFY" | "REJECT",
    id: string,
    documentRelatedTo: "CLINIC",
    documentField: DocField,
    url: string,
  ) => void;
}
