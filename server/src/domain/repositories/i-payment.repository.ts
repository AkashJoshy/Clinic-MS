import type { IBaseRepository } from "./i-base.repository.ts";
import type { Payment } from "../entities/payment.entity.ts";
import type {
  PaymentPurpose,
  PaymentSource,
  PaymentStatus,
} from "../types/payment.types.ts";

export interface IPaymentRepository extends IBaseRepository<Payment> {
  findByReferenceId(
    referenceId: string,
    purpose: PaymentPurpose,
  ): Promise<Payment | null>;

  findByOrderId(orderId: string): Promise<Payment | null>;

  findByTransactionId(transactionId: string): Promise<Payment | null>;

  findByUserId(userId: string): Promise<Payment[]>;

  findByUserIdAndStatus(
    userId: string,
    status: PaymentStatus,
  ): Promise<Payment[]>;

  findByUserIdAndPurpose(
    userId: string,
    purpose: PaymentPurpose,
  ): Promise<Payment[]>;

  findByUserIdAndSource(
    userId: string,
    source: PaymentSource,
  ): Promise<Payment[]>;
}
