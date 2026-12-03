import type {
  CreateAppointmentOrderDto,
  CreateAppointmentOrderResponseDto,
} from "../../../../dto/appointment.dto.ts";

export interface ICreateAppointmentOrderUseCase {
  execute(
    data: CreateAppointmentOrderDto,
  ): Promise<CreateAppointmentOrderResponseDto>;
}
