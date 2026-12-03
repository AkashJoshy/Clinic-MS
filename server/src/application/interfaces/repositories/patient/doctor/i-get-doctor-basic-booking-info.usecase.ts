import type { DoctorBasicBookingInfoResponseDto } from "../../../../dto/doctor.dto.ts";

export interface IGetDoctorBasicBookingInfoUseCase {
  execute(
    doctorId: string,
  ): Promise<DoctorBasicBookingInfoResponseDto | null>;
}