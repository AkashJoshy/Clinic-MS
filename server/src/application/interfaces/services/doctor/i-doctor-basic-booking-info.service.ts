import type { Doctor } from "../../../../domain/entities/doctor.entity.ts";
import type { DoctorBasicBookingInfoDto } from "../../../dto/doctor.dto.ts";

export interface IDoctorBasicBookingInfoService {
  executeOne(doctor: Doctor): Promise<DoctorBasicBookingInfoDto>;

  executeMany(doctors: Doctor[]): Promise<DoctorBasicBookingInfoDto[]>;
}
