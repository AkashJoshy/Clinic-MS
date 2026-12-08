import type {
  GetPaymentSummaryDto,
  PaymentsSummaryResponseDto,
} from "../../dto/payment.dto.ts";
import type { IPaymentSummaryService } from "../../interfaces/services/payment/i-payment-summary.service.ts";

export class PaymentSummaryService implements IPaymentSummaryService {
  private calculate(
    payments: GetPaymentSummaryDto[],
  ): PaymentsSummaryResponseDto {
    return payments.reduce(
      (acc, payment) => {
        acc.totalBills += 1;
        acc.statusCounts.all += 1;

        if (payment.status === "PAID") {
          acc.totalPaidAmount += payment.amount;
          acc.statusCounts.paid += 1;
        } else if (payment.status === "PARTIALLY_REFUNDED") {
          acc.totalPaidAmount += Math.max(
            0,
            payment.amount - (payment.refundedAmount || 0),
          );
        } else if (payment.status === "PENDING") {
          acc.pendingAmount += payment.amount;
          acc.statusCounts.unpaid += 1;
        } else if (payment.status === "FAILED") {
          acc.statusCounts.unpaid += 1;
        }

        acc.totalRefundedAmount += payment.refundedAmount || 0;

        return acc;
      },
      {
        totalPaidAmount: 0,
        pendingAmount: 0,
        totalRefundedAmount: 0,
        totalBills: 0,
        statusCounts: {
          all: 0,
          paid: 0,
          unpaid: 0,
        },
      } satisfies PaymentsSummaryResponseDto,
    );
  }

  calculatePatientSummary(
    payments: GetPaymentSummaryDto[],
  ): PaymentsSummaryResponseDto {
    return this.calculate(payments);
  }

  calculateDoctorSummary(
    payments: GetPaymentSummaryDto[],
  ): PaymentsSummaryResponseDto {
    return this.calculate(payments);
  }

  calculateDoctorAndPatientSummary(
    payments: GetPaymentSummaryDto[],
  ): PaymentsSummaryResponseDto {
    return this.calculate(payments);
  }
}
