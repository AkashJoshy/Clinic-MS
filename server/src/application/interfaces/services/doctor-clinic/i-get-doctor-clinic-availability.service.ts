import type { ServiceMode } from "../../../../domain/types/shared.types.ts";
import type { DoctorClinic } from "../../../../domain/entities/doctor-clinic.entity.ts";
import type { DateAvailabilityItem } from "../../../../domain/types/doctor-clinic.types.ts";

export interface IGetDoctorClinicAvailabilityService {
  executeOne(
    doctorClinic: DoctorClinic,
    date: string,
    mode: ServiceMode,
  ): DateAvailabilityItem;

  executeMany(
    doctorClinic: DoctorClinic,
    mode: ServiceMode,
  ): DateAvailabilityItem[];

}
