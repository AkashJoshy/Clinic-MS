import type { AdminDoctorInfo } from "../../admin/doctor/doctor.types";
import type { ClinicStatus } from "../../doctor/clinic.types";
import type { BasicDoctorInfo, DoctorStatus } from "../../doctor/doctor.types";
import type {
  EntityStatus,
  ServiceMode,
} from "../../shared/common/common.types";
import type { Gender } from "../patient.types";

export interface DoctorBasicBookingInfoResponse {
  id: string;
  displayName: string;
  experienceYears: number;
  gender: Gender;
  averageRating: number;
  totalReviews: number;
  bio: string | null;
  specialization: string | null;
  status: DoctorStatus;
  profilePictureUrl: string;
  doctorClinicDetails: {
    id: string;
    clinic: {
      id: string;
      status: ClinicStatus;
      name: string;
      about: string | null;
      location: string | null;
    } | null;
    clinicAddress: {
      id: string;
      city: string;
      state: string;
      country: string;
      street: string;
      latitude?: number;
      longitude?: number;
    } | null;
    mode: ServiceMode;
    isActive: boolean;
    timeZone: string;
    consultationFee: number;
  }[];
  address: {
    id: string;
    city: string;
    state: string;
    country: string;
    street: string;
  } | null;
  departmentDetails: {
    id: string;
    name: string;
    status: EntityStatus;
    mode: ServiceMode;
  } | null;
}
