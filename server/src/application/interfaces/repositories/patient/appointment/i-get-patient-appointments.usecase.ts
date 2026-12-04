import type {
  GetPatientAppointmentsQueryDto,
  PatientAppointmentResponseDto,
} from "../../../../dto/appointment.dto.ts";

export interface IGetPatientAppointmentsUseCase {
  execute(
    query: GetPatientAppointmentsQueryDto,
  ): Promise<PatientAppointmentResponseDto>;
}
