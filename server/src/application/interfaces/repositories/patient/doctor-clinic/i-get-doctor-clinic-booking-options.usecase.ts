import type { DoctorClinicBookingOptionsResponseDto } from "../../../../dto/doctor-clinic.dto.ts";

export interface IGetDoctorClinicBookingOptionsUseCase {
  execute(
    doctorClinicId: string,
  ): Promise<DoctorClinicBookingOptionsResponseDto[] | null>;
}
