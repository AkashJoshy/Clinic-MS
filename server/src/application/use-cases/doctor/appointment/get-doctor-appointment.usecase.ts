import mongoose from "mongoose";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import type { IClinicRepository } from "../../../../domain/repositories/i-clinic.repository.ts";
import type { IDoctorClinicTokenSlotRepository } from "../../../../domain/repositories/i-doctor-clinic-token-slot.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { IPatientRepository } from "../../../../domain/repositories/i-patient.repository.ts";
import type { PatientAppointmentDetailsResponseDto } from "../../../dto/appointment.dto.ts";
import type { IGetDoctorAppointmentUseCase } from "../../../interfaces/repositories/doctor/appointment/i-get-doctor-appointment.usecase.ts";
import { AppointmentMapper } from "../../../mappers/patient/appointment.mapper.ts";

export class GetDoctorAppointmentUseCase
  implements IGetDoctorAppointmentUseCase
{
  constructor(
    private readonly _appointmentRepository: IAppointmentRepository,
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _patientRepository: IPatientRepository,
    private readonly _clinicRepository: IClinicRepository,
    private readonly _doctorClinicTokenSlotRepository: IDoctorClinicTokenSlotRepository,
  ) {}

  async execute(
    userId: string,
    appointmentId: string,
  ): Promise<PatientAppointmentDetailsResponseDto> {
    if (!appointmentId || !mongoose.Types.ObjectId.isValid(appointmentId)) {
      throw new NotFoundError("Appointment");
    }

    const [doctor, appointment] = await Promise.all([
      this._doctorRepository.findOneBy({ userId }),
      this._appointmentRepository.findById(appointmentId),
    ]);

    if (!doctor || !doctor.id || !appointment) {
      throw new NotFoundError("Appointment");
    }

    if (appointment.doctorId !== doctor.id) {
      throw new NotFoundError("Appointment");
    }

    const [patient, clinic, tokenSlot] = await Promise.all([
      this._patientRepository.findById(appointment.patientId),
      this._clinicRepository.findById(appointment.clinicId),
      appointment.doctorClinicTokenSlotId
        ? this._doctorClinicTokenSlotRepository.findById(
            appointment.doctorClinicTokenSlotId,
          )
        : Promise.resolve(null),
    ]);

    if (!patient) {
      throw new NotFoundError("Patient");
    }

    return AppointmentMapper.toAppointmentDetails(
      appointment,
      patient,
      doctor,
      clinic,
      tokenSlot?.heldUntil ?? null,
    );
  }
}
