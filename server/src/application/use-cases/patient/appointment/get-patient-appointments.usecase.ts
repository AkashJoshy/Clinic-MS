import type {
  GetPatientAppointmentsQueryDto,
  PatientAppointmentResponseDto,
} from "../../../dto/appointment.dto.ts";
import type { IGetPatientAppointmentsUseCase } from "../../../interfaces/repositories/patient/appointment/i-get-patient-appointments.usecase.ts";
import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import type { IPatientRepository } from "../../../../domain/repositories/i-patient.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import { BadRequestError } from "../../../../domain/errors/bad-request.error.ts";
import type { IAppointmentListService } from "../../../interfaces/services/shared/appointment/i-appointment-list.service.ts";

export class GetPatientAppointmentsUseCase implements IGetPatientAppointmentsUseCase {
  constructor(
    private readonly _patientRepository: IPatientRepository,
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _appointmentRepository: IAppointmentRepository,
    private readonly _appointmentListService: IAppointmentListService,
  ) {}

  async execute(
    query: GetPatientAppointmentsQueryDto,
  ): Promise<PatientAppointmentResponseDto> {
    const profiles = await this._patientRepository.findAllByUserId(
      query.userId,
    );

    const searchTerm = query.search?.trim();

    if (!profiles) {
      throw new BadRequestError("No Patient Profiles found!");
    }

    const profileIds = profiles.filter((p) => p.id !== null).map((p) => p.id);

    const displayNameFilter = searchTerm
      ? {
          displayName: { $regex: searchTerm, $options: "i" },
        }
      : {};

    const matchingDoctors = searchTerm
      ? await this._doctorRepository.findByName(displayNameFilter)
      : [];

    const matchingPatients = searchTerm
      ? await this._patientRepository.findByName(displayNameFilter)
      : profiles;

    const matchedPatientIds = matchingPatients?.map((p) => p.id);

    const matchedDoctorIds = matchingDoctors?.map((p) => p.id);

    const patientsFilter = {
      patientId: { $in: matchedPatientIds },
    };

    const doctorsFilter = {
      doctorId: { $in: matchedDoctorIds },
    };

    const overallAppointments = await this._appointmentRepository.findByIds(
      "patientId",
      profileIds as string[],
    );

    const searchOptions = searchTerm
      ? {
          $or: [
            {
              mode: { $regex: searchTerm, $options: "i" },
            },
            {
              appointmentNumber: {
                $regex: searchTerm,
                $options: "i",
              },
            },
            patientsFilter,
            doctorsFilter,
          ],
        }
      : {};

    const statusFilter = query.status
      ? {
          ...(query.status === "ALL" ? {} : { status: query.status }),
        }
      : {};

    const filters = {
      $and: [
        {
          patientId: { $in: profileIds },
        },
        searchOptions,
        statusFilter,
      ],
    };

    const allAppointments = await this._appointmentRepository.paginate(
      filters,
      {
        limit: query?.limit,
        page: query.page,
        sort: { createdAt: -1 },
      },
    );

    const response = await this._appointmentListService.execute<PatientAppointmentResponseDto>(
      allAppointments,
      overallAppointments,
      {
        includePatients: true,
        includeDoctors: true,
        includeClinics: true,
      },
    );

    return response;
  }
}
