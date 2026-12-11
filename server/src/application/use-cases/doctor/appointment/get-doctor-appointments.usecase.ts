import type {
  DoctorAppointmentDto,
  DoctorAppointmentResponseDto,
  GetDoctorAppointmentsQueryDto,
} from "../../../dto/appointment.dto.ts";
import type { IGetDoctorAppointmentsUseCase } from "../../../interfaces/repositories/doctor/appointment/i-get-doctor-appointments.usecase.ts";
import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import type { IPatientRepository } from "../../../../domain/repositories/i-patient.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { IClinicRepository } from "../../../../domain/repositories/i-clinic.repository.ts";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import { DoctorAppointmentMapper } from "../../../mappers/doctor/appointment.mapper.ts";
import type { IAppointmentListService } from "../../../interfaces/services/shared/appointment/i-appointment-list.service.ts";

export class GetDoctorAppointmentsUseCase implements IGetDoctorAppointmentsUseCase {
  constructor(
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _patientRepository: IPatientRepository,
    private readonly _clinicRepository: IClinicRepository,
    private readonly _appointmentRepository: IAppointmentRepository,
    private readonly _appointmentListService: IAppointmentListService,
  ) {}

  async execute(
    query: GetDoctorAppointmentsQueryDto,
  ): Promise<DoctorAppointmentResponseDto> {
    const doctor = await this._doctorRepository.findOneBy({
      userId: query.userId,
    });

    if (!doctor || !doctor.id) {
      throw new NotFoundError("Doctor");
    }

    const overallAppointments = await this._appointmentRepository.findByIds(
      "doctorId",
      [doctor.id],
    );

    const searchTerm = query.search?.trim();
    let searchFilter: Record<string, any> = {};

    if (searchTerm) {
      const [matchingPatients, matchingClinics] = await Promise.all([
        this._patientRepository.findByName({
          $or: [
            { displayName: { $regex: searchTerm, $options: "i" } },
            { patientNumber: { $regex: searchTerm, $options: "i" } },
          ],
        }),
        this._clinicRepository.findByName({
          name: { $regex: searchTerm, $options: "i" },
        }),
      ]);

      const matchedPatientIds = (matchingPatients ?? [])
        .map((p) => p.id)
        .filter(Boolean);
      const matchedClinicIds = (matchingClinics ?? [])
        .map((c) => c.id)
        .filter(Boolean);

      const orConditions: Record<string, any>[] = [
        { appointmentNumber: { $regex: searchTerm, $options: "i" } },
        { mode: { $regex: searchTerm, $options: "i" } },
        { reason: { $regex: searchTerm, $options: "i" } },
      ];

      if (matchedPatientIds.length > 0) {
        orConditions.push({ patientId: { $in: matchedPatientIds } });
      }
      if (matchedClinicIds.length > 0) {
        orConditions.push({ clinicId: { $in: matchedClinicIds } });
      }

      searchFilter = { $or: orConditions };
    }

    const statusFilter =
      query.status && query.status !== "ALL" ? { status: query.status } : {};

    const filters: Record<string, any> = {
      doctorId: doctor.id,
      ...searchFilter,
      ...statusFilter,
    };

    const paginatedAppointments = await this._appointmentRepository.paginate(
      filters,
      {
        limit: query.limit ?? 6,
        page: query.page,
        sort: { createdAt: -1 },
      },
    );

    const patientIds = [
      ...new Set(paginatedAppointments.data.map((appt) => appt.patientId)),
    ];
    const clinicIds = [
      ...new Set(paginatedAppointments.data.map((appt) => appt.clinicId)),
    ];

    const [patients, clinics] = await Promise.all([
      this._patientRepository.findByIds("id", patientIds),
      this._clinicRepository.findByIds("id", clinicIds),
    ]);

    const patientsMap = new Map(patients.map((item) => [item.id, item]));
    const clinicsMap = new Map(clinics.map((item) => [item.id, item]));

    const mappedAppointments: DoctorAppointmentDto[] =
      paginatedAppointments.data.map((appt) =>
        DoctorAppointmentMapper.toAppointmentList(
          appt,
          patientsMap.get(appt.patientId),
          clinicsMap.get(appt.clinicId),
        ),
      );

      

    return await this._appointmentListService.execute<DoctorAppointmentResponseDto>(
      paginatedAppointments,
      overallAppointments,
      {
        includePatients: true,
        includeDoctors: false,
        includeClinics: true,
      },
    );
  }
}
