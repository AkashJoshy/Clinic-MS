import type { PatientAppointmentDetailsResponseDto } from "../../../../dto/appointment.dto.ts";

export interface IGetDoctorAppointmentUseCase {
  execute(
    userId: string,
    appointmentId: string,
  ): Promise<PatientAppointmentDetailsResponseDto>;
}
