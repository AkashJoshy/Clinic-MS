import type { Payment } from "../../domain/entities/payment.entity.ts";
import type {
  PaymentPurpose,
  PaymentSource,
  PaymentStatus,
} from "../../domain/types/payment.types.ts";

export interface CreateRazorpayPaymentInputDto {
  userId: string;
  referenceId: string;
  amount: number;
  currency: string;
  orderId: string;
}

export interface CreateWalletPaymentInputDto {
  userId: string;
  referenceId: string;
  amount: number;
  currency: string;
}

export type CreatePaymentInputDto =
  | CreateRazorpayPaymentInputDto
  | CreateWalletPaymentInputDto;

export type CreatePaymentResponseDto = Payment;

export type PatientPaymentFilterStatus = "ALL" | "PAID" | "UNPAID";

export interface GetPatientPaymentsQueryDto {
  userId: string;
  page: number;
  limit?: number | undefined;
  search?: string | undefined;
  status?: PatientPaymentFilterStatus | undefined;
}

export interface PatientPaymentItemDto {
  id: string | null;
  userId: string;
  purpose: PaymentPurpose;
  referenceId: string;
  referenceLabel?: string;
  source: PaymentSource;
  amount: number;
  refundedAmount: number;
  currency: string;
  status: PaymentStatus;
  orderId: string | null;
  transactionId: string | null;
  paidAt: Date | null;
  failedAt: Date | null;
  refundedAt: Date | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface PaymentsSummaryDto {
  totalPaidAmount: number;
  pendingAmount: number;
  totalRefundedAmount: number;
  totalBills: number;
  statusCounts: {
    all: number;
    paid: number;
    unpaid: number;
  };
}

export type PaymentsSummaryResponseDto = PaymentsSummaryDto

export type PatientPaymentsSummaryDto = PaymentsSummaryDto

export type GetPaymentSummaryDto = Payment

export interface PatientPaymentsResponseDto {
  data: PatientPaymentItemDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  summary: PatientPaymentsSummaryDto;
}
