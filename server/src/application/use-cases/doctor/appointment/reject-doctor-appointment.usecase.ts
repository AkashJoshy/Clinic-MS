import { BadRequestError } from "../../../../domain/errors/bad-request.error.ts";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import type { IClinicRepository } from "../../../../domain/repositories/i-clinic.repository.ts";
import type { IDoctorClinicTokenSlotRepository } from "../../../../domain/repositories/i-doctor-clinic-token-slot.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { IPatientRepository } from "../../../../domain/repositories/i-patient.repository.ts";
import type { PatientAppointmentDetailsResponseDto } from "../../../dto/appointment.dto.ts";
import type { IRejectDoctorAppointmentUseCase } from "../../../interfaces/repositories/doctor/appointment/i-reject-doctor-appointment.usecase.ts";
import {
  buildDoctorAppointmentDetailsResponse,
  findDoctorOwnedAppointment,
  releaseAppointmentTokenSlot,
} from "./doctor-appointment-action.helper.ts";

export class RejectDoctorAppointmentUseCase
  implements IRejectDoctorAppointmentUseCase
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
    reason?: string,
  ): Promise<PatientAppointmentDetailsResponseDto> {
    const { doctor, appointment } = await findDoctorOwnedAppointment(
      userId,
      appointmentId,
      this._doctorRepository,
      this._appointmentRepository,
    );

    appointment.reject(reason);

    const updatedAppointment =
      await this._appointmentRepository.findByIdAndUpdate(appointmentId, {
        status: appointment.status,
        cancelledAt: appointment.cancelledAt,
        cancellationReason: appointment.cancellationReason,
      });

    if (!updatedAppointment) {
      throw new NotFoundError("Appointment");
    }

    await releaseAppointmentTokenSlot(
      updatedAppointment,
      this._doctorClinicTokenSlotRepository,
    );

    return buildDoctorAppointmentDetailsResponse(
      updatedAppointment,
      doctor,
      this._patientRepository,
      this._clinicRepository,
      this._doctorClinicTokenSlotRepository,
    );
  }
}
