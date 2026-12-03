import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IDoctorClinicRepository } from "../../../../domain/repositories/i-doctor-clinic.repository.ts";
import type {
  DoctorClinicAvailabilityResponseDto,
  GetDoctorClinicAvailabilityDto,
} from "../../../dto/doctor-clinic.dto.ts";
import type { IGetDoctorClinicAvailabilityUseCase } from "../../../interfaces/repositories/patient/doctor-clinic/i-get-doctor-clinic-availability.usecase.ts";
import type { IGetDoctorClinicAvailabilityService } from "../../../interfaces/services/doctor-clinic/i-get-doctor-clinic-availability.service.ts";

export class GetDoctorClinicAvailabilityUseCase implements IGetDoctorClinicAvailabilityUseCase {
  constructor(
    private readonly _doctorClinicRepository: IDoctorClinicRepository,
    private readonly _getDoctorClinicAvailabilityService: IGetDoctorClinicAvailabilityService,
  ) {}

  async execute(
    data: GetDoctorClinicAvailabilityDto,
  ): Promise<DoctorClinicAvailabilityResponseDto | null> {
    const { doctorClinicId, mode } = data;

    if (!doctorClinicId) {
      throw new NotFoundError("Doctor Clinic");
    }

    const doctorClinic =
      await this._doctorClinicRepository.findById(doctorClinicId);

    if (!doctorClinic || !doctorClinic.id) {
      throw new NotFoundError("Doctor Clinic");
    }

    const availability = this._getDoctorClinicAvailabilityService.executeMany(
      doctorClinic,
      mode,
    );

    return {
      doctorClinicId: doctorClinic.id,
      mode: mode,
      availability,
    };
  }
}
