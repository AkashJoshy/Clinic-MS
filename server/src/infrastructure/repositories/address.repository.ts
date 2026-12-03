import mongoose from "mongoose";
import type { IAddressRepository } from "../../domain/repositories/i-address.repository.ts";
import { BaseRepository } from "./base/base.repository.ts";
import { Address } from "../../domain/entities/address.entity.ts";
import type { IAddress } from "../models/address/address.types.ts";
import { AddressModel } from "../models/address/address.model.ts";
import { AddressPersistenceMapper } from "../mappers/address.persistence-mapper.ts";

export class AddressRepository
  extends BaseRepository<Address, IAddress>
  implements IAddressRepository
{
  constructor() {
    super(AddressModel);
  }

  async deleteByUserId(userId: string): Promise<void> {
    await this.model.deleteOne({ userId: new mongoose.Types.ObjectId(userId) });
  }

  protected toDomain(doc: IAddress): Address {
    return AddressPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: Address): Partial<IAddress> {
    return AddressPersistenceMapper.toPersistence(entity);
  }
}
