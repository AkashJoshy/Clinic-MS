import type { PatientAppointmentDetailsResponseDto } from "../../../../dto/appointment.dto.ts";

export interface IGetPatientAppointmentUseCase {
  execute(
    userId: string,
    appointmentId: string,
  ): Promise<PatientAppointmentDetailsResponseDto>;
}
