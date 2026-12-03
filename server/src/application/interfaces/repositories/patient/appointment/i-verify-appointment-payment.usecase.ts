import type {
  VerifyAppointmentPaymentDto,
  VerifyAppointmentPaymentResponseDto,
} from "../../../../dto/appointment.dto.ts";

export interface IVerifyAppointmentPaymentUseCase {
  execute(
    data: VerifyAppointmentPaymentDto,
  ): Promise<VerifyAppointmentPaymentResponseDto>;
}
