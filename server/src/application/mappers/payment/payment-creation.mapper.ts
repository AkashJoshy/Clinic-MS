import { Payment } from "../../../domain/entities/payment.entity.ts";
import type {
  CreatePaymentInputDto,
  CreateRazorpayPaymentInputDto,
} from "../../dto/payment.dto.ts";

export class PaymentCreationMapper {
  static toWalletTopUpPayment(data: CreateRazorpayPaymentInputDto): Payment {
    return Payment.createForWalletTopUpUsingRazorpay({
      id: null,
      userId: data.userId,
      referenceId: data.referenceId,
      amount: data.amount,
      refundedAmount: 0,
      currency: data.currency,
      orderId: data.orderId,
      transactionId: null,
      paidAt: null,
      failedAt: null,
      refundedAt: null,
      createdAt: null,
      updatedAt: null,
    });
  }

  static toAppointmentPayment(data: CreatePaymentInputDto): Payment {
    const commonData = this.toCommonPaymentData(data);

    if ("orderId" in data) {
      return Payment.createForAppointmentUsingRazorpay({
        ...commonData,
        orderId: data.orderId,
        transactionId: null,
        paidAt: null,
      });
    }

    return Payment.createForAppointmentUsingWallet({
      ...commonData,
      orderId: null,
      transactionId: null,
      paidAt: new Date(),
    });
  }

  static toSubscriptionPayment(data: CreatePaymentInputDto): Payment {
    const commonData = this.toCommonPaymentData(data);

    if ("orderId" in data) {
      return Payment.createForSubscriptionUsingRazorpay({
        ...commonData,
        orderId: data.orderId,
        transactionId: null,
        paidAt: null,
      });
    }

    return Payment.createForSubscriptionUsingWallet({
      ...commonData,
      orderId: null,
      transactionId: null,
      paidAt: new Date(),
    });
  }

  private static toCommonPaymentData(data: CreatePaymentInputDto) {
    return {
      id: null,
      userId: data.userId,
      referenceId: data.referenceId,
      amount: data.amount,
      refundedAmount: 0,
      currency: data.currency,
      failedAt: null,
      refundedAt: null,
      createdAt: null,
      updatedAt: null,
    };
  }
}
