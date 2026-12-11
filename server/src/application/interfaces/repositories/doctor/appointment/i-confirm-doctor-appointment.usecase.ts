import type { PatientAppointmentDetailsResponseDto } from "../../../../dto/appointment.dto.ts";

export interface IConfirmDoctorAppointmentUseCase {
  execute(
    userId: string,
    appointmentId: string,
  ): Promise<PatientAppointmentDetailsResponseDto>;
}
