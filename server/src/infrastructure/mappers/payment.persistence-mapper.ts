import { Types } from "mongoose";
import { Payment } from "../../domain/entities/payment.entity.ts";
import type { IPayment } from "../models/payment/payment.types.ts";

export class PaymentPersistenceMapper {
  static toDomain(doc: IPayment): Payment {
    return Payment.create({
      id: doc._id.toString(),
      userId: doc.userId.toString(),
      purpose: doc.purpose,
      referenceId: doc.referenceId,
      source: doc.source,
      amount: doc.amount,
      refundedAmount: doc.refundedAmount ?? 0,
      currency: doc.currency,
      status: doc.status,
      orderId: doc.orderId ?? null,
      transactionId: doc.transactionId ?? null,
      paidAt: doc.paidAt ?? null,
      failedAt: doc.failedAt ?? null,
      refundedAt: doc.refundedAt ?? null,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(entity: Payment): Partial<IPayment> {
    return {
      ...(entity.id && {
        _id: new Types.ObjectId(entity.id),
      }),
      userId: new Types.ObjectId(entity.userId),
      purpose: entity.purpose,
      referenceId: entity.referenceId,
      source: entity.source,
      amount: entity.amount,
      refundedAmount: entity.refundedAmount,
      currency: entity.currency,
      status: entity.status,
      orderId: entity.orderId,
      transactionId: entity.transactionId,
      paidAt: entity.paidAt,
      failedAt: entity.failedAt,
      refundedAt: entity.refundedAt,
    };
  }
}
