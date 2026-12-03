import type {
  DoctorClinicAvailabilityResponseDto,
  GetDoctorClinicAvailabilityDto,
} from "../../../../dto/doctor-clinic.dto.ts";

export interface IGetDoctorClinicAvailabilityUseCase {
  execute(
    data: GetDoctorClinicAvailabilityDto,
  ): Promise<DoctorClinicAvailabilityResponseDto | null>;
}
