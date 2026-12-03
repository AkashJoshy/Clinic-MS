import type { Doctor } from "../../../domain/entities/doctor.entity.ts";
import type { IDoctorClinicContextService } from "../../interfaces/services/doctor-clinic/i-doctor-clinic-context.service.ts";
import type { DoctorBasicBookingInfoDto } from "../../dto/doctor.dto.ts";
import type { IDepartmentRepository } from "../../../domain/repositories/i-department.repository.ts";
import type { IAddressDetailsService } from "../../interfaces/services/shared/address/i-address-details.service.ts";
import type { IDepartmentDetailsService } from "../../interfaces/services/shared/i-department-details.service.ts";
import { DoctorMapper } from "../../mappers/patient/doctor.mapper.ts";
import type { IDoctorBasicBookingInfoService } from "../../interfaces/services/doctor/i-doctor-basic-booking-info.service.ts";

export class DoctorBasicBookingInfoService implements IDoctorBasicBookingInfoService {
  constructor(
    private _departmentRepository: IDepartmentRepository,
    private _addressDetailsService: IAddressDetailsService,
    private _departmentDetailsService: IDepartmentDetailsService,
    private _doctorClinicContextService: IDoctorClinicContextService,
  ) {}

  async executeOne(doctor: Doctor): Promise<DoctorBasicBookingInfoDto> {
      
    console.log(`Doctor Id: `)
    console.log(doctor.id)
    const doctorClinicDetails =
      await this._doctorClinicContextService.executeOne(doctor.id!);

    console.log(`Doctor Clinic Details: `)
    console.log(doctorClinicDetails)

    const doctorAddress = await this._addressDetailsService.executeOne(
      "Doctor",
      doctor.userId!,
    );

    const department = await this._departmentDetailsService.executeOne(
      doctor.departmentId!,
    );

    const updatedDoctorClinicDetails: DoctorBasicBookingInfoDto["doctorClinicDetails"] =
      doctorClinicDetails.map((dc) =>
        DoctorMapper.toBookingDoctorClinicDetails(dc),
      );

    return DoctorMapper.toDoctorBasicBookingInfo(
      doctor,
      updatedDoctorClinicDetails,
      doctorAddress,
      department,
    )

  }

  async executeMany(doctors: Doctor[]): Promise<DoctorBasicBookingInfoDto[]> {
    
    const doctorIds = doctors
      .map((doctor) => doctor.id)
      .filter((id): id is string => id !== null);

    const doctorClinicDetails =
      await this._doctorClinicContextService.executeMany(doctorIds);

    console.log(`DoctorClinicDetails: `)
    console.log(doctorClinicDetails)

    const doctorClinicDetailsMap = new Map(
      doctorClinicDetails.map((details) => [details[0]?.doctorId, details]),
    )

    return doctors.map((doctor) => {
      const clinicDetails = doctorClinicDetailsMap.get(doctor.id) ?? [];

      return {
        // Add your required doctor properties here.
      } as DoctorBasicBookingInfoDto;
    });
  }

}
