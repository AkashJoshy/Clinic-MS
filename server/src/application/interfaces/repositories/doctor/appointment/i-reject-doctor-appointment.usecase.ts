import type { PatientAppointmentDetailsResponseDto } from "../../../../dto/appointment.dto.ts";

export interface IRejectDoctorAppointmentUseCase {
  execute(
    userId: string,
    appointmentId: string,
    reason?: string,
  ): Promise<PatientAppointmentDetailsResponseDto>;
}
