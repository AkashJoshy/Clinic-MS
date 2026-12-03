import mongoose from "mongoose";
import { Kyc } from "../../domain/entities/kyc.entity.ts";
import { BaseRepository } from "./base/base.repository.ts";
import type { IKycRepository } from "../../domain/repositories/i-kyc.repository.ts";
import type { IKyc } from "../models/kyc/kyc.types.ts";
import { KycModel } from "../models/kyc/kyc.model.ts";
import type { KycUserRole } from "../../domain/types/kyc.types.ts";
import type { ModeRoleRef } from "../../domain/types/user.types.ts";
import { KycPersistenceMapper } from "../mappers/kyc.persistence-mapper.ts";

const ROLE_TO_OWNER_TYPE: Record<KycUserRole, ModeRoleRef> = {
  PATIENT: "Patient",
  DOCTOR: "Doctor",
  ADMIN: "Admin",
} as Record<KycUserRole, ModeRoleRef>;

const OWNER_TYPE_TO_ROLE: Partial<Record<string, KycUserRole>> = {
  Patient: "PATIENT",
  Doctor: "DOCTOR",
  Admin: "ADMIN",
};

export class KycRepository
  extends BaseRepository<Kyc, IKyc>
  implements IKycRepository
{
  constructor() {
    super(KycModel);
  }

  async findByUserId(userId: string): Promise<Kyc | null> {
    const doc = await KycModel.findOne({
      ownerId: new mongoose.Types.ObjectId(userId),
    });

    return doc ? this.toDomain(doc) : null;
  }

  protected toDomain(doc: IKyc): Kyc {
    return KycPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: Kyc): Partial<IKyc> {
    return KycPersistenceMapper.toPersistence(entity);
  }
}
