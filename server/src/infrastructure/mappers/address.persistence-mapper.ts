import mongoose from "mongoose";
import type { IAddress } from "../models/address/address.types.ts";
import { Address } from "../../domain/entities/address.entity.ts";

export class AddressPersistenceMapper {
  static toDomain(doc: IAddress): Address {
    return Address.create({
      id: doc._id?.toString() ?? null,
      ownerId: doc.ownerId.toString(),
      ownerType: doc.ownerType,
      addressLine: doc.addressLine,
      country: doc.country,
      state: doc.state,
      city: doc.city,
      pincode: doc.pincode,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(entity: Address): Partial<IAddress> {
    return {
      ownerId: new mongoose.Types.ObjectId(entity.ownerId!),
      ownerType: entity.ownerType,
      addressLine: entity.addressLine,
      country: entity.country,
      state: entity.state,
      city: entity.city,
      pincode: entity.pincode,
      createdAt: entity.createdAt ?? null,
      updatedAt: entity.updatedAt ?? null,
    };
  }
}
