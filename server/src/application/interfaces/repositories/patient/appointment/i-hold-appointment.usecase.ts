import type {
  HoldAppointmentDto,
  HoldAppointmentResponseDto,
} from "../../../../dto/appointment.dto.ts";

export interface IHoldAppointmentUseCase {
  execute(
    data: HoldAppointmentDto,
  ): Promise<HoldAppointmentResponseDto | null>;
}
