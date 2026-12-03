import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { DoctorBasicBookingInfoResponseDto } from "../../../dto/doctor.dto.ts";
import type { IGetDoctorBasicBookingInfoUseCase } from "../../../interfaces/repositories/patient/doctor/i-get-doctor-basic-booking-info.usecase.ts";
import type { IDoctorBasicBookingInfoService } from "../../../interfaces/services/doctor/i-doctor-basic-booking-info.service.ts";

export class GetDoctorBasicBookingInfoUseCase implements IGetDoctorBasicBookingInfoUseCase {
  constructor(
    private _doctorRepository: IDoctorRepository,
    private _doctorBasicBookingInfoService: IDoctorBasicBookingInfoService,
  ) {}

  async execute(
    doctorId: string,
  ): Promise<DoctorBasicBookingInfoResponseDto | null> {
    const doctor = await this._doctorRepository.findById(doctorId);

    if (!doctor || !doctor.id || !doctor.userId) {
      return null;
    }

    const response =
      await this._doctorBasicBookingInfoService.executeOne(doctor);

    console.log(`Response: `)
    console.log(response)

    

    return response;
  }
}
