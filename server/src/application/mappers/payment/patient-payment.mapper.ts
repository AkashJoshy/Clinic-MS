import { Payment } from "../../../domain/entities/payment.entity.ts";
import type {
  PatientPaymentItemDto,
  PatientPaymentsResponseDto,
  PatientPaymentsSummaryDto,
} from "../../dto/payment.dto.ts";

export class PatientPaymentMapper {
  static toPatientPaymentItemDto(
    payment: Payment,
    appointmentNumber?: string,
  ): PatientPaymentItemDto {
    const referenceLabel = appointmentNumber
      ? `Appointment #${appointmentNumber}`
      : payment.purpose === "WALLET_TOPUP"
        ? "Wallet Top-Up"
        : payment.purpose === "APPOINTMENT"
          ? "Appointment Booking"
          : "Subscription";

    return {
      id: payment.id,
      userId: payment.userId,
      purpose: payment.purpose,
      referenceId: payment.referenceId,
      referenceLabel,
      source: payment.source,
      amount: payment.amount,
      refundedAmount: payment.refundedAmount,
      currency: payment.currency,
      status: payment.status,
      orderId: payment.orderId,
      transactionId: payment.transactionId,
      paidAt: payment.paidAt,
      failedAt: payment.failedAt,
      refundedAt: payment.refundedAt,
      createdAt: payment.createdAt,
      updatedAt: payment.updatedAt,
    };
  }

  static toPatientPaymentsResponseDto(
    data: PatientPaymentItemDto[],
    pagination: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
      hasNextPage: boolean;
    },
    summary: PatientPaymentsSummaryDto,
  ): PatientPaymentsResponseDto {
    return {
      data,
      total: pagination.total,
      page: pagination.page,
      limit: pagination.limit,
      totalPages: pagination.totalPages,
      hasNextPage: pagination.hasNextPage,
      hasPrevPage: pagination.page > 1,
      summary,
    };
  }
}
