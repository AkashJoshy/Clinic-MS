import type {
  GetPatientAppointmentsQueryDto,
  PatientAppointmentDto,
  PatientAppointmentResponseDto,
} from "../../../dto/appointment.dto.ts";
import type { IGetPatientAppointmentsUseCase } from "../../../interfaces/repositories/patient/appointment/i-get-patient-appointments.usecase.ts";
import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import type { IPatientRepository } from "../../../../domain/repositories/i-patient.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { IClinicRepository } from "../../../../domain/repositories/i-clinic.repository.ts";
import { BadRequestError } from "../../../../domain/errors/bad-request.error.ts";
import { Appointment } from "../../../../domain/entities/appointment.entity.ts";
import { AppointmentMapper } from "../../../mappers/patient/appointment.mapper.ts";

export class GetPatientAppointmentsUseCase implements IGetPatientAppointmentsUseCase {
  constructor(
    private readonly _patientRepository: IPatientRepository,
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _clinicRepository: IClinicRepository,
    private readonly _appointmentRepository: IAppointmentRepository,
  ) {}

  async execute(
    query: GetPatientAppointmentsQueryDto,
  ): Promise<PatientAppointmentResponseDto> {
    const displayNameFilter = query.search?.trim()
      ? {
          displayName: { $regex: query.search.trim(), $options: "i" },
        }
      : {};

    const matchingDoctors = query.search?.trim()
      ? await this._doctorRepository.findByName(displayNameFilter)
      : [];

    const matchingPatients = query.search?.trim()
      ? await this._patientRepository.findByName(displayNameFilter)
      : [];

    const matchedPatientIds = matchingPatients?.map((p) => p.id);

    const matchedDoctorIds = matchingDoctors?.map((p) => p.id);

    const patientsFilter = {
      patientId: { $in: matchedPatientIds },
    };

    const doctorsFilter = {
      doctorId: { $in: matchedDoctorIds },
    };

    console.log(patientsFilter);

    const profiles = await this._patientRepository.findAllByUserId(
      query.userId,
    );

    if (!profiles) {
      throw new BadRequestError("No Patient Profiles found!");
    }

    const profileIds = profiles.filter((p) => p.id !== null).map((p) => p.id);

    const overallAppointments = await this._appointmentRepository.findByIds(
      "patientId",
      profileIds as string[],
    );

    const searchOptions = query.search?.trim()
      ? {
          $or: [
            { mode: { $regex: query.search.trim(), $options: "i" } },
            {
              appointmentNumber: { $regex: query.search.trim(), $options: "i" },
            },
            doctorsFilter,
            patientsFilter,
          ],
        }
      : {};

    const statusFilter = query.status
      ? {
          ...(query.status === "ALL"
            ? { ...searchOptions }
            : { status: query.status }),
        }
      : {};

    const filters = {
      ...searchOptions,
      ...statusFilter,
    };

    const allAppointments = await this._appointmentRepository.paginate(
      filters,
      {
        limit: query?.limit,
        page: query.page,
        sort: { createdAt: -1 },
      },
    );

    const patientIds = [
      ...new Set(allAppointments.data.map((appt) => appt.patientId)),
    ];

    const doctorIds = [
      ...new Set(allAppointments.data.map((appt) => appt.doctorId)),
    ];

    const clinicIds = [
      ...new Set(allAppointments.data.map((appt) => appt.clinicId)),
    ];

    const [patients, doctors, clinics] = await Promise.all([
      this._patientRepository.findByIds("id", patientIds),
      this._doctorRepository.findByIds("id", doctorIds),
      this._clinicRepository.findByIds("id", clinicIds),
    ]);

    const patientsMap = new Map(patients.map((item) => [item.id, item]));

    const doctorsMap = new Map(doctors.map((item) => [item.id, item]));

    const clinicsMap = new Map(clinics.map((item) => [item.id, item]));

    const upgradedAppointments: PatientAppointmentDto[] =
      allAppointments.data.map((appt) => {
        const patient = patientsMap.get(appt.patientId);
        const doctor = doctorsMap.get(appt.doctorId);
        const clinic = clinicsMap.get(appt.clinicId);

        return AppointmentMapper.toAppointmentList(
          appt,
          patient,
          doctor,
          clinic,
        );
      });

    return AppointmentMapper.toAppointmentListResponse(
      upgradedAppointments,
      allAppointments,
      overallAppointments,
    );
  }
}
