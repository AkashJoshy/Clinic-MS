
import type { Document, Types } from "mongoose";
import type {
  PaymentPurpose,
  PaymentSource,
  PaymentStatus,
} from "../../../domain/types/payment.types.ts";

export interface IPayment extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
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
  createdAt: Date;
  updatedAt: Date;
}
