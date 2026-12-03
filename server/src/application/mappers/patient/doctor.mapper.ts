import type { Doctor } from "../../../domain/entities/doctor.entity.ts";
import type { SafeDepartment } from "../../../domain/types/admin.types.ts";
import type { ServiceMode } from "../../../domain/types/shared.types.ts";
import type { DepartmentDto } from "../../dto/department.dto.ts";
import type { SafeDoctorClinic } from "../../dto/doctor-clinic.dto.ts";
import type {
  DoctorBasicBookingInfoDto,
  DoctorClinicDetailsBasicDto,
  DoctorClinicDetailsBasicResponseDto,
  PatientDoctorDetailsDto,
  PatientDoctorDetailsResponseDto,
} from "../../dto/doctor.dto.ts";
import type { SafeAddress } from "../../dto/shared.dto.ts";

export class DoctorMapper {
  static toPatientDoctorDetailsCard(
    doctorDetails: PatientDoctorDetailsDto,
  ): PatientDoctorDetailsResponseDto {
    const {
      id,
      gender,
      averageRating,
      totalReviews,
      displayName,
      profilePicture,
      experienceYears,
      status,
    } = doctorDetails.doctor;

    const doctorClinicDetails = doctorDetails.doctorClinicDetails;
    const department = doctorDetails.department;
    const address = doctorDetails.address;

    return {
      doctor: {
        id: id,
        gender: gender,
        averageRating: averageRating,
        totalReviews: totalReviews,
        experienceYears: experienceYears,
        displayName: displayName,
        profilePicture: profilePicture,
        status: status,
      },
      doctorClinicDetails: doctorClinicDetails,
      department: department ? department : null,
      address: address ? address : null,
    };
  }

  static toDoctorClinicDetailsBasic(
    doctorClinicDetails: DoctorClinicDetailsBasicDto,
  ): DoctorClinicDetailsBasicResponseDto {
    const { id, consultationFee, isActive, timeZone, mode } =
      doctorClinicDetails;
    const clinic = doctorClinicDetails.clinic;

    return {
      id,
      consultationFee,
      isActive,
      timeZone,
      mode,
      clinic: clinic
        ? {
            id: clinic.id,
            name: clinic.name,
            status: clinic.status,
          }
        : null,
    };
  }

  static toBookingDoctorClinicDetails(
    doctorClinicDetails: DoctorBasicBookingInfoDto["doctorClinicDetails"][0],
  ) {
    return {
      clinic: doctorClinicDetails.clinic
        ? {
            id: doctorClinicDetails.clinic.id,
            name: doctorClinicDetails.clinic.name,
            about: doctorClinicDetails.clinic.about,
            status: doctorClinicDetails.clinic.status,
            location: doctorClinicDetails.clinic.location,
          }
        : null,
      clinicAddress: doctorClinicDetails?.clinicAddress
        ? {
            id: doctorClinicDetails.clinicAddress.id,
            addressLine: doctorClinicDetails.clinicAddress.addressLine,
            city: doctorClinicDetails.clinicAddress.city,
            state: doctorClinicDetails.clinicAddress.state,
            country: doctorClinicDetails.clinicAddress.country,
          }
        : null,
      id: doctorClinicDetails.id,
      consultationFee: doctorClinicDetails.consultationFee,
      isActive: doctorClinicDetails.isActive,
      mode: doctorClinicDetails.mode,
      timeZone: doctorClinicDetails.timeZone,
    };
  }

  static toDoctorBasicBookingInfo(
    doctor: Doctor,
    doctorClinicDetails: DoctorBasicBookingInfoDto["doctorClinicDetails"],
    doctorAddress: SafeAddress | null,
    department: DepartmentDto | null,
  ): DoctorBasicBookingInfoDto {
    return {
      id: doctor.id,
      displayName: doctor.displayName,
      averageRating: doctor.averageRating,
      bio: doctor.bio,
      profilePictureUrl: doctor.profilePicture.url,
      experienceYears: doctor.experienceYears,
      gender: doctor.gender,
      specialization: doctor.specialization,
      status: doctor.status,
      totalReviews: doctor.totalReviews,
      doctorClinicDetails,
      address: doctorAddress
        ? {
            id: doctorAddress.id,
            addressLine: doctorAddress.addressLine,
            city: doctorAddress.city,
            country: doctorAddress.country,
            state: doctorAddress.state,
          }
        : null,
      departmentDetails: department
        ? {
            id: department.id,
            name: department.name,
            status: department.status,
            mode: department.mode,
          }
        : null,
    };
  }

  static toDoctorClinicBookingOptions(
    doctorClinic: SafeDoctorClinic,
    mode: ServiceMode,
  ) {
    return {
      id: doctorClinic.id,
      doctorId: doctorClinic.doctorId,
      clinicId: doctorClinic.clinicId,
      mode: mode,
      consultationFee: doctorClinic.consultationFee,
      timeZone: doctorClinic.timeZone,
      isActive: doctorClinic.isActive,
    };
  }
}
