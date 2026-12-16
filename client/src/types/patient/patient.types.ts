import type { ImageData } from "../shared/common/common.types";
import type { Address } from "../shared/user.types";
import type { PatientFormInstance } from "@/hooks/use-patient-form.hook";
import type { RELATIONS } from "@/constants/form-fields.constants";
import type { EmergencyContact, PatientProfile } from "./profile/profile.types";
import type { FilterState } from "./doctor/search-doctor.types";

export interface Patient {
  id: null | string;
  userId: string;
  displayName: string;
  patientNumber: string;
  imageUrl: ImageData;
  relation: RelationToPatient;
  medicalInformation: MedicalInformation;
  emergencyContact: EmergencyContact;
  dateOfBirth: string;
  gender: Gender;
  createdAt: string;
  updatedAt: string;
}

export interface MedicalInformation {
  bloodGroup: string;
  allergies: string[];
  chronicConditions: string[];
}

export type BaseProfile = Omit<
  Patient,
  | "id"
  | "patientNumber"
  | "displayName"
  | "medicalInformation"
  | "emergencyContact"
  | "createdAt"
  | "updatedAt"
  | "imageUrl"
>;

export type BaseAddress = Omit<
  Address,
  "createdAt" | "updatedAt" | "ownerType"
>;

export interface LocationDto {
  latitude: number;
  longitude: number;
  radius: number;
}

export type RelationToPatient = (typeof RELATIONS)[number];

export type Gender = "MALE" | "FEMALE" | "OTHERS" | "PREFER NOT TO SAY";

export interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onApplyFilters: (filters: FilterState) => void;
  departments: { id: string; name: string }[];
  doctors: string[];
}

export type FormChangeEvent = React.ChangeEvent<
  HTMLInputElement | HTMLSelectElement
>;
export type FormEvent = React.FormEvent<HTMLElement>;

export interface AddProfileProps {
  isSubmit: boolean;
  onClose?: () => void;
  formInstance?: PatientFormInstance;
}

export interface ShowCase {
  title: string;
  about: string;
}

export interface PatientProfileOptionProps {
  profile: PatientProfile;
  isSelected: boolean;
  isActiveProfile: boolean;
  primaryColor?: string;
  onSelect: (patientId: string) => void;
}
