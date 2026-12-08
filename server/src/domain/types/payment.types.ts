export type PaymentSource = "RAZORPAY" | "WALLET";

export type PaymentPurpose =
  | "APPOINTMENT"
  | "SUBSCRIPTION"
  | "WALLET_TOPUP";

export type PaymentStatus =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "REFUNDED"
  | "PARTIALLY_REFUNDED";

export interface PaymentProps {
  id: string | null;
  userId: string;
  purpose: PaymentPurpose;
  referenceId: string;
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