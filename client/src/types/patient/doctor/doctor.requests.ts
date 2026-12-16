import type { ServiceMode } from "@/types/shared/common/common.types";

export type GetPatientDoctorsQueryParams = {
  search?: string | undefined;
  gender?: string | undefined;
  specializations?: string[] | undefined;
  consultationModes?: string[] | undefined;
  experience?: string | undefined;
  rating?: string | number | undefined;
  sort?: string | undefined;
  limit?: number | undefined;
  page?: number | undefined;
};

export interface DoctorClinicAvailabilityPayload {
  doctorClinicId: string;
  mode?: string;
}

export interface DoctorClinicAvailabilityByDatePayload {
  doctorClinicId: string;
  date: string;
  mode: ServiceMode;
}