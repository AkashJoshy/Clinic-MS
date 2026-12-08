
import { Payment } from "../../domain/entities/payment.entity.ts";
import type { IPaymentRepository } from "../../domain/repositories/i-payment.repository.ts";
import type {
  PaymentPurpose,
  PaymentSource,
  PaymentStatus,
} from "../../domain/types/payment.types.ts";
import { PaymentPersistenceMapper } from "../mappers/payment.persistence-mapper.ts";
import { PaymentModel } from "../models/payment/payment.model.ts";
import type { IPayment } from "../models/payment/payment.types.ts";
import { BaseRepository } from "./base/base.repository.ts";

export class PaymentRepository
  extends BaseRepository<Payment, IPayment>
  implements IPaymentRepository
{
  constructor() {
    super(PaymentModel);
  }

  protected toDomain(doc: IPayment): Payment {
    return PaymentPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: Payment): Partial<IPayment> {
    return PaymentPersistenceMapper.toPersistence(entity);
  }

  async findByReferenceId(
    referenceId: string,
    purpose: PaymentPurpose,
  ): Promise<Payment | null> {
    const doc = await PaymentModel.findOne({
      referenceId,
      purpose,
    });

    if (!doc) return null;

    return this.toDomain(doc);
  }

  async findByOrderId(orderId: string): Promise<Payment | null> {
    const doc = await PaymentModel.findOne({ orderId });

    if (!doc) return null;

    return this.toDomain(doc);
  }

  async findByTransactionId(
    transactionId: string,
  ): Promise<Payment | null> {
    const doc = await PaymentModel.findOne({ transactionId });

    if (!doc) return null;

    return this.toDomain(doc);
  }

  async findByUserId(userId: string): Promise<Payment[]> {
    const docs = await PaymentModel.find({ userId });

    return docs.map((doc) => this.toDomain(doc));
  }

  async findByUserIdAndStatus(
    userId: string,
    status: PaymentStatus,
  ): Promise<Payment[]> {
    const docs = await PaymentModel.find({
      userId,
      status,
    });

    return docs.map((doc) => this.toDomain(doc));
  }

  async findByUserIdAndPurpose(
    userId: string,
    purpose: PaymentPurpose,
  ): Promise<Payment[]> {
    const docs = await PaymentModel.find({
      userId,
      purpose,
    });

    return docs.map((doc) => this.toDomain(doc));
  }

  async findByUserIdAndSource(
    userId: string,
    source: PaymentSource,
  ): Promise<Payment[]> {
    const docs = await PaymentModel.find({
      userId,
      source,
    });

    return docs.map((doc) => this.toDomain(doc));
  }
}
