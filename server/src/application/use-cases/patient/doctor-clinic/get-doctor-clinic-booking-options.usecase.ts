import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IClinicRepository } from "../../../../domain/repositories/i-clinic.repository.ts";
import type { IDoctorClinicRepository } from "../../../../domain/repositories/i-doctor-clinic.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { ServiceMode } from "../../../../domain/types/shared.types.ts";
import type { DoctorClinicBookingOptionsResponseDto } from "../../../dto/doctor-clinic.dto.ts";
import type { IGetDoctorClinicBookingOptionsUseCase } from "../../../interfaces/repositories/patient/doctor-clinic/i-get-doctor-clinic-booking-options.usecase.ts";
import { DoctorMapper } from "../../../mappers/patient/doctor.mapper.ts";

export class GetDoctorClinicBookingOptionsUseCase implements IGetDoctorClinicBookingOptionsUseCase {
  constructor(
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _clinicRepository: IClinicRepository,
    private readonly _doctorClinicRepository: IDoctorClinicRepository,
  ) {}

  async execute(
    doctorClinicId: string,
  ): Promise<DoctorClinicBookingOptionsResponseDto[] | null> {
    if (!doctorClinicId) {
      throw new NotFoundError("Doctor Clinic");
    }

    const doctorClinic =
      await this._doctorClinicRepository.findById(doctorClinicId);

    if (!doctorClinic || !doctorClinic.id || !doctorClinic.doctorId || !doctorClinic.clinicId) {
      throw new NotFoundError("Doctor Clinic");
    }
    
    const doctor = await this._doctorRepository.findById(doctorClinic.doctorId)
    
    if (!doctor || !doctor.id) {
      throw new NotFoundError("Doctor");
    }
    
    const clinic = await this._clinicRepository.findById(doctorClinic.clinicId)

    if (!clinic || !clinic.id) {
      throw new NotFoundError("Clinic");
    }

    const supportedModes: ServiceMode[] =
      doctorClinic.mode === "BOTH"
        ? ["ONLINE", "OFFLINE"]
        : [doctorClinic.mode];

    return supportedModes.map((mode) =>
      DoctorMapper.toDoctorClinicBookingOptions(doctorClinic, mode),
    );
    
  }
}
