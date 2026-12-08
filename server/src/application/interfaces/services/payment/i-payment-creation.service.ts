import type {
  CreatePaymentInputDto,
  CreatePaymentResponseDto,
  CreateRazorpayPaymentInputDto,
} from "../../../dto/payment.dto.ts";

export interface IPaymentCreationService {
  executeWalletTopUp(
    data: CreateRazorpayPaymentInputDto,
  ): Promise<CreatePaymentResponseDto>;

  executeAppointment(
    data: CreatePaymentInputDto,
  ): Promise<CreatePaymentResponseDto>;

  executeSubscription(
    data: CreatePaymentInputDto,
  ): Promise<CreatePaymentResponseDto>;
}
