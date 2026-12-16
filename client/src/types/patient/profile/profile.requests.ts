import type { BaseProfile, MedicalInformation } from "../patient.types";
import type { EmergencyContactDetails, PersonalProfile } from "./profile.types";

export interface PersonalProfilePayload extends PersonalProfile {}

export interface EmergencyContactPayload extends EmergencyContactDetails {}

export type PatientProfilePayload = BaseProfile & MedicalInformation & { name: string };
