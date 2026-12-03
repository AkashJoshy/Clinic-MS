import type {
  DoctorClinicDateAvailabilityResponseDto,
  GetDoctorClinicAvailabilityByDateDto,
} from "../../../../dto/doctor-clinic.dto.ts";

export interface IGetDoctorClinicAvailabilityByDateUseCase {
  execute(
    data: GetDoctorClinicAvailabilityByDateDto,
  ): Promise<DoctorClinicDateAvailabilityResponseDto | null>;
}
