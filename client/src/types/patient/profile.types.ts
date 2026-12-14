import type { FieldErrors, FieldValues, UseFormHandleSubmit, UseFormRegister, UseFormReset, UseFormSetValue, UseFormWatch } from "react-hook-form";
import type {
  BaseAddress,
  FormChangeEvent,
  Gender,
  Patient,
  RelationToPatient,
} from "./patient.types";
import type { PersonalDetailsForm } from "@/schemas/patient/patient.schema";
import type { Dispatch, SetStateAction } from "react";
import type { ImageData } from "../shared/common.types";

export interface PersonalProfile {
  id: string;
  displayName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender;
  bloodGroup: string;
  allergies: string[];
  chronicConditions: string[];
}

export interface ProfileAddress {
  ownerId: string;
  addressLine: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relationship: RelationToPatient;
}

export type EmergencyContactDetails = EmergencyContact & { id: string };

export type ProfileEmergency = EmergencyContactDetails;

export type PatientProfile = {
  patient: Omit<Patient, "imageUrl"> & {
    imageUrl: Omit<ImageData, "publicId">;
  };
} & {
  address: BaseAddress | null;
};

export type PersonalDetailsProps = {
  handleSave: (prof: PersonalProfile) => boolean;
  handleChange: (e: FormChangeEvent) => void;
  displayClasses: string;
  labelClasses: string;
  inputClasses: string;
  patientProfile: PersonalProfile;
  originalProfile: PersonalProfile;
  setProfile: (pro: PersonalProfile) => void;
  setOriginalProfile: (pro: PersonalProfile) => void;
};

export interface UsePatientProfileReturn {
  handleSubmit: UseFormHandleSubmit<PersonalDetailsForm>;
  register: UseFormRegister<PersonalDetailsForm>;
  watch: UseFormWatch<PersonalDetailsForm>;
  setValue: UseFormSetValue<PersonalDetailsForm>;
  reset: UseFormReset<PersonalDetailsForm>;
  errors: FieldErrors<PersonalDetailsForm>;
  allergyInput: string;
  setAllergyInput: React.Dispatch<React.SetStateAction<string>>;
  chronicInput: string;
  setChronicInput: React.Dispatch<React.SetStateAction<string>>;
  allergies: string[];
  chronicConditions: string[];
  addAllergy: (e?: React.FormEvent) => void;
  removeAllergy: (item: string) => void;
  addChronic: (e?: React.FormEvent) => void;
  removeChronic: (item: string) => void;
}


export interface EmergencyDetailsProps {
  handleSave: (details: EmergencyContactDetails) => boolean;
  handleChange: (e: FormChangeEvent) => void;
  labelClasses: string;
  inputClasses: string;
  displayClasses: string;
  emergencyContact: EmergencyContactDetails;
  originalEmergencyContact: EmergencyContactDetails;
  setEmergencyContact: (det: EmergencyContactDetails) => void;
  setOriginalEmergencyContact: (det: EmergencyContactDetails) => void;
}

export type AddressDetailsProps = {
  handleSave: (addr: ProfileAddress) => boolean;
  handleChange: (e: FormChangeEvent) => void;
  disabledInputClasses: string;
  labelClasses: string;
  inputClasses: string;
  address: ProfileAddress;
  originalAddress: ProfileAddress;
  setAddress: Dispatch<SetStateAction<ProfileAddress>>;
  setOriginalAddress: Dispatch<SetStateAction<ProfileAddress>>;
};

export interface UseMedicalConditionsProps<T extends FieldValues> {
  setValue: UseFormSetValue<T>;
  allergies: string[];
  chronicConditions: string[];
}
