import { Types } from "mongoose";
import { WalletTransaction } from "../../domain/entities/wallet-transaction.entity.ts";
import type { IPersistenceWalletTransaction } from "../models/wallet-transaction/wallet-transaction.types.ts";

export class WalletTransactionPersistenceMapper {
  static toDomain(doc: IPersistenceWalletTransaction): WalletTransaction {
    return WalletTransaction.create({
      id: doc._id.toString(),
      walletId: doc.walletId.toString(),
      ownerId: doc.ownerId.toString(),
      ownerType: doc.ownerType,
      type: doc.type,
      amount: doc.amount,
      currency: doc.currency,
      source: doc.source,
      paymentMethod: doc.paymentMethod,
      status: doc.status,
      referenceId: doc.referenceId,
      description: doc.description,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(
    entity: WalletTransaction,
  ): Partial<IPersistenceWalletTransaction> {
    return {
      ...(entity.id && { _id: new Types.ObjectId(entity.id) }),
      walletId: new Types.ObjectId(entity.walletId),
      ownerId: new Types.ObjectId(entity.ownerId),
      ownerType: entity.ownerType,
      type: entity.type,
      amount: entity.amount,
      currency: entity.currency,
      source: entity.source,
      paymentMethod: entity.paymentMethod,
      status: entity.status,
      referenceId: entity.referenceId,
      description: entity.description,
      ...(entity.createdAt && { createdAt: entity.createdAt ?? null }),
      ...(entity.updatedAt && { updatedAt: entity.updatedAt ?? null }),
    };
  }
}
