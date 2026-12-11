import type { PatientAppointmentDetailsResponseDto } from "../../../../dto/appointment.dto.ts";

export interface ICancelDoctorAppointmentUseCase {
  execute(
    userId: string,
    appointmentId: string,
    reason?: string,
  ): Promise<PatientAppointmentDetailsResponseDto>;
}
