import { Types } from "mongoose";
import { Wallet } from "../../domain/entities/wallet.entity.ts";
import { ownerModel } from "../../domain/enums/user.enums.ts";
import type { IWallet } from "../models/wallet/wallet.types.ts";

export class WalletPersistenceMapper {
  static toDomain(doc: IWallet): Wallet {
    return Wallet.create({
      id: doc._id.toString(),
      ownerId: doc.ownerId.toString(),
      ownerType: doc.ownerType,
      balance: doc.balance,
      currency: doc.currency,
      status: doc.status,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(entity: Wallet): Partial<IWallet> {
    return {
      ...(entity.id && { _id: new Types.ObjectId(entity.id) }),
      ownerId: new Types.ObjectId(entity.ownerId),
      ownerType: entity.ownerType,
      ownerModel: ownerModel[entity.ownerType],
      balance: entity.balance,
      currency: entity.currency,
      status: entity.status,
      ...(entity.createdAt && { createdAt: entity.createdAt ?? null }),
      ...(entity.updatedAt && { updatedAt: entity.updatedAt ?? null }),
    };
  }
}
