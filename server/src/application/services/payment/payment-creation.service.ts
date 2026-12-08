import type { Payment } from "../../../domain/entities/payment.entity.ts";
import type { IPaymentRepository } from "../../../domain/repositories/i-payment.repository.ts";
import type {
  CreatePaymentInputDto,
  CreateRazorpayPaymentInputDto,
} from "../../dto/payment.dto.ts";
import type { IPaymentCreationService } from "../../interfaces/services/payment/i-payment-creation.service.ts";
import { PaymentCreationMapper } from "../../mappers/payment/payment-creation.mapper.ts";

export class PaymentCreationService implements IPaymentCreationService {
  constructor(private _paymentRepository: IPaymentRepository) {}

  async executeWalletTopUp(
    data: CreateRazorpayPaymentInputDto,
  ): Promise<Payment> {
    const payment = PaymentCreationMapper.toWalletTopUpPayment(data);

    return this._paymentRepository.save(payment);
  }

  async executeAppointment(data: CreatePaymentInputDto): Promise<Payment> {
    const payment = PaymentCreationMapper.toAppointmentPayment(data);

    return this._paymentRepository.save(payment);
  }

  async executeSubscription(data: CreatePaymentInputDto): Promise<Payment> {
    const payment = PaymentCreationMapper.toSubscriptionPayment(data);

    return this._paymentRepository.save(payment);
  }
}
