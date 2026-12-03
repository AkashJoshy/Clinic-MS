import { Types } from "mongoose";
import { BaseRepository } from "./base/base.repository.ts";
import { WalletTransactionModel } from "../models/wallet-transaction/wallet-transaction.model.ts";
import { WalletTransaction } from "../../domain/entities/wallet-transaction.entity.ts";
import type { IWalletTransactionRepository } from "../../domain/repositories/i-wallet-transaction-repository.ts";
import type { IPersistenceWalletTransaction } from "../models/wallet-transaction/wallet-transaction.types.ts";
import { WalletTransactionPersistenceMapper } from "../mappers/wallet-transaction.persistence-mapper.ts";

export class WalletTransactionRepository
  extends BaseRepository<WalletTransaction, IPersistenceWalletTransaction>
  implements IWalletTransactionRepository
{
  constructor() {
    super(WalletTransactionModel);
  }

  async findPendingTransactions(): Promise<WalletTransaction[]> {
    const cutoffDate = new Date(Date.now() - 15 * 60 * 1000);

    const transactions = await WalletTransactionModel.find().where({
      status: "PENDING",
      createdAt: { $lt: cutoffDate },
    });

    if (transactions.length === 0 || !transactions) return [];
    return transactions.map((transaction) => this.toDomain(transaction));
  }

  async findByWalletId(walletId: string): Promise<WalletTransaction[]> {
    const docs = await WalletTransactionModel.find({
      walletId: new Types.ObjectId(walletId),
    }).sort({ createdAt: -1 });

    return docs.map((doc) => this.toDomain(doc));
  }

  async findByReferenceId(
    referenceId: string,
  ): Promise<WalletTransaction | null> {
    const doc = await WalletTransactionModel.findOne({
      referenceId,
    });

    if (!doc) {
      return null;
    }

    return this.toDomain(doc);
  }

  protected toDomain(doc: IPersistenceWalletTransaction): WalletTransaction {
    return WalletTransactionPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(
    entity: WalletTransaction,
  ): Partial<IPersistenceWalletTransaction> {
    return WalletTransactionPersistenceMapper.toPersistence(entity);
  }
}
