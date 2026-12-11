import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import type { IClinicRepository } from "../../../../domain/repositories/i-clinic.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { IPatientRepository } from "../../../../domain/repositories/i-patient.repository.ts";
import type {
  AppointmentListOptionsDto,
  PatientAppointmentDto,
} from "../../../dto/appointment.dto.ts";
import type { IAppointmentListService } from "../../../interfaces/services/shared/appointment/i-appointment-list.service.ts";
import { AppointmentMapper } from "../../../mappers/patient/appointment.mapper.ts";

export class AppointmentListService implements IAppointmentListService {
  constructor(
    private readonly _patientRepository: IPatientRepository,
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _clinicRepository: IClinicRepository,
  ) {}

  async execute<TResponse>(
    appointments: Awaited<ReturnType<IAppointmentRepository["paginate"]>>,
    overallAppointments: Awaited<
      ReturnType<IAppointmentRepository["findByIds"]>
    >,
    options: AppointmentListOptionsDto = {},
  ): Promise<TResponse> {
    const {
      includePatients = true,
      includeDoctors = true,
      includeClinics = true,
    } = options;

    const patientIds = [
      ...new Set(appointments.data.map((appt) => appt.patientId)),
    ];

    const doctorIds = [
      ...new Set(appointments.data.map((appt) => appt.doctorId)),
    ];

    const clinicIds = [
      ...new Set(appointments.data.map((appt) => appt.clinicId)),
    ];

    const [patients, doctors, clinics] = await Promise.all([
      includePatients && patientIds.length
        ? this._patientRepository.findByIds("id", patientIds)
        : Promise.resolve([]),

      includeDoctors && doctorIds.length
        ? this._doctorRepository.findByIds("id", doctorIds)
        : Promise.resolve([]),

      includeClinics && clinicIds.length
        ? this._clinicRepository.findByIds("id", clinicIds)
        : Promise.resolve([]),
    ]);

    const patientsMap = new Map(patients.map((item) => [item.id, item]));

    const doctorsMap = new Map(doctors.map((item) => [item.id, item]));

    const clinicsMap = new Map(clinics.map((item) => [item.id, item]));

    const upgradedAppointments: PatientAppointmentDto[] = appointments.data.map(
      (appt) => {
        return AppointmentMapper.toAppointmentList(
          appt,
          patientsMap.get(appt.patientId),
          doctorsMap.get(appt.doctorId),
          clinicsMap.get(appt.clinicId),
        );
      },
    );

    return AppointmentMapper.toAppointmentListResponse(
      upgradedAppointments,
      appointments,
      overallAppointments,
    ) as TResponse;
  }
}
