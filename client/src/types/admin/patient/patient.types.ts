import type { Dispatch, SetStateAction } from "react";
import type { BaseAddress, Patient } from "../../patient/patient.types";
import type { ImageData } from "../../shared/common/common.types";
import type { User } from "../../shared/user.types";

export type PatientBasicInfo = {
  patient: Pick<
    Patient,
    | "id"
    | "displayName"
    | "patientNumber"
    | "medicalInformation"
    | "gender"
    | "userId"
    | "createdAt"
  > & {
    imageUrl: Omit<ImageData, "publicId">;
  };
} & {
  user: Pick<User, "email" | "phone" | "isActive" | "isBlocked">;
};

export interface PatientFilterState {
  status: "ALL" | "ACTIVE" | "INACTIVE";
  gender: "ALL" | "MALE" | "FEMALE" | "OTHERS" | "PREFER NOT TO SAY";
  sortBy: "NEWEST" | "OLDEST" | "NAME_ASC" | "NAME_DESC";
}

export interface PatientFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: PatientFilterState;
  onApplyFilters: (filters: PatientFilterState) => void;
  isDark: boolean;
}

export interface PatientListItemProps {
  patientInfo: PatientBasicInfo;
  setPatientInfo: Dispatch<SetStateAction<PatientBasicInfo[]>>;
  isDark: boolean;
}

export type PatientDetailsTab =
  | "overview"
  | "appointments"
  | "medical-records"
  | "reviews";

export type PatientInfo = {
  patient: Omit<Patient, "imageUrl"> & {
    imageUrl: Omit<ImageData, "publicId">;
  };
} & {
  address: BaseAddress | null;
} & {
  user: Pick<
    User,
    | "email"
    | "phone"
    | "createdAt"
    | "isActive"
    | "isBlocked"
    | "isEmailVerified"
  >;
};

type PatientProfCard = Pick<
  Patient,
  "displayName" | "patientNumber" | "relation"
> & {
  imageUrl: {
    url: string;
  };
};

export type PatientProfileCardProps = {
  patient: PatientProfCard;
  isActive: boolean;
  isBlocked: boolean;
  isEmailVerified: boolean;
  isDark: boolean;
};

export interface PatientContactCardProps {
  email?: string;
  phone?: string;
  createdAt?: Date;
  isDark: boolean;
}

export type PatientPersonalInformation = {
  patient: Pick<
    Patient,
    | "createdAt"
    | "updatedAt"
    | "dateOfBirth"
    | "medicalInformation"
    | "emergencyContact"
    | "gender"
  >;
  address: BaseAddress | null;
  isDark: boolean;
};
