import { Types } from "mongoose";
import { BaseRepository } from "./base/base.repository.ts";
import type { IDoctorReapplicationRepository } from "../../domain/repositories/i-doctor-reapplication.repository.ts";
import { DoctorReapplicationModel } from "../models/doctor-reapplication/doctor-reapplication.model.ts";

import { DoctorReapplication } from "../../domain/entities/doctor-reapplication.entity.ts";
import type { IDoctorReapplication } from "../models/doctor-reapplication/doctor-reapplication.types.ts";
import { DoctorReapplicationPersistenceMapper } from "../mappers/doctor-reapplication.persistence-mapper.ts";

export class DoctorReapplicationRepository
  extends BaseRepository<DoctorReapplication, IDoctorReapplication>
  implements IDoctorReapplicationRepository
{
  constructor() {
    super(DoctorReapplicationModel);
  }

  async findByDoctorId(doctorId: string): Promise<DoctorReapplication | null> {
    const document = await DoctorReapplicationModel.findOne({
      doctorId: new Types.ObjectId(doctorId),
      status: {
        $in: ["PENDING", "SUBMITTED"],
      },
    }).sort({
      createdAt: -1,
    });

    if (!document) {
      return null;
    }

    return this.toDomain(document);
  }

  async findByTokenHash(
    tokenHash: string,
  ): Promise<DoctorReapplication | null> {
    const document = await DoctorReapplicationModel.findOne({
      tokenHash,
    });

    if (!document) {
      return null;
    }

    return this.toDomain(document);
  }

  protected toDomain(doc: IDoctorReapplication): DoctorReapplication {
    return DoctorReapplicationPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(
    entity: DoctorReapplication,
  ): Partial<IDoctorReapplication> {
    return DoctorReapplicationPersistenceMapper.toPersistence(entity);
  }
}
