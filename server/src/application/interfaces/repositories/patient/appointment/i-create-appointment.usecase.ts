import type {
  CreateAppointmentDto,
  CreateAppointmentResponseDto,
} from "../../../../dto/appointment.dto.ts";

export interface ICreateAppointmentUseCase {
  execute(
    data: CreateAppointmentDto,
  ): Promise<CreateAppointmentResponseDto | null>;
}
