import type {
  DoctorAppointmentResponseDto,
  GetDoctorAppointmentsQueryDto,
} from "../../../../dto/appointment.dto.ts";

export interface IGetDoctorAppointmentsUseCase {
  execute(
    query: GetDoctorAppointmentsQueryDto,
  ): Promise<DoctorAppointmentResponseDto>;
}
