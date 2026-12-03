import { Types } from "mongoose";

import { BaseRepository } from "./base/base.repository.ts";
import { WalletModel } from "../models/wallet/wallet.model.ts";
import { Wallet } from "../../domain/entities/wallet.entity.ts";
import type { IWallet } from "../models/wallet/wallet.types.ts";
import type { IWalletRepository } from "../../domain/repositories/i-wallet-repository.ts";
import { ownerModel } from "../../domain/enums/user.enums.ts";
import type { WalletOwnerType } from "../../domain/types/wallet.types.ts";
import { WalletPersistenceMapper } from "../mappers/wallet.persistence-mapper.ts";

export class WalletRepository
  extends BaseRepository<Wallet, IWallet>
  implements IWalletRepository
{
  constructor() {
    super(WalletModel);
  }

  async findByOwner(
    ownerId: string,
    ownerType: WalletOwnerType,
  ): Promise<Wallet | null> {
    const doc = await WalletModel.findOne({
      ownerId,
      ownerType,
    });

    if (!doc) {
      return null;
    }

    return this.toDomain(doc);
  }

  protected toDomain(doc: IWallet): Wallet {
    return WalletPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: Wallet): Partial<IWallet> {
    return WalletPersistenceMapper.toPersistence(entity);
  }
}
