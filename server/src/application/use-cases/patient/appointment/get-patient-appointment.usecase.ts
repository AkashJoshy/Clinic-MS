import mongoose from "mongoose";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import type { IClinicRepository } from "../../../../domain/repositories/i-clinic.repository.ts";
import type { IDoctorClinicTokenSlotRepository } from "../../../../domain/repositories/i-doctor-clinic-token-slot.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { IPatientRepository } from "../../../../domain/repositories/i-patient.repository.ts";
import type { PatientAppointmentDetailsResponseDto } from "../../../dto/appointment.dto.ts";
import type { IGetPatientAppointmentUseCase } from "../../../interfaces/repositories/patient/appointment/i-get-patient-appointment.usecase.ts";
import { AppointmentMapper } from "../../../mappers/patient/appointment.mapper.ts";

export class GetPatientAppointmentUseCase implements IGetPatientAppointmentUseCase {
  constructor(
    private readonly _appointmentRepository: IAppointmentRepository,
    private readonly _patientRepository: IPatientRepository,
    private readonly _doctorRepository: IDoctorRepository,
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

    const [profiles, appointment] = await Promise.all([
      this._patientRepository.findAllByUserId(userId),
      this._appointmentRepository.findById(appointmentId),
    ]);

    if (!appointment) {
      throw new NotFoundError("Appointment");
    }

    const ownedProfile = profiles?.find((p) => p.id === appointment.patientId);
    if (!ownedProfile) {
      throw new NotFoundError("Appointment");
    }

    const [doctor, clinic, tokenSlot] = await Promise.all([
      this._doctorRepository.findById(appointment.doctorId),
      this._clinicRepository.findById(appointment.clinicId),
      appointment.doctorClinicTokenSlotId
        ? this._doctorClinicTokenSlotRepository.findById(
            appointment.doctorClinicTokenSlotId,
          )
        : Promise.resolve(null),
    ]);

    return AppointmentMapper.toAppointmentDetails(
      appointment,
      ownedProfile,
      doctor,
      clinic,
      tokenSlot?.heldUntil ?? null,
    )
    
  }
}
