import { BaseRepository } from "./base/base.repository.ts";
import type { IDoctorSubscriptionHistoryRepository } from "../../domain/repositories/i-doctor-subscription-history.repository.ts";
import { DoctorSubscriptionHistory } from "../../domain/entities/doctor-subscription-history.entity.ts";
import type { IDoctorSubscriptionHistory } from "../models/doctor-subscription-history/doctor-subscription-history.types.ts";
import DoctorSubscriptionHistoryModel from "../models/doctor-subscription-history/doctor-subscription-history.model.ts";
import { Types } from "mongoose";
import { DoctorSubscriptionHistoryPersistenceMapper } from "../mappers/doctor-subscription-history.persistence-mapper.ts";

export class DoctorSubscriptionHistoryRepository
  extends BaseRepository<DoctorSubscriptionHistory, IDoctorSubscriptionHistory>
  implements IDoctorSubscriptionHistoryRepository
{
  constructor() {
    super(DoctorSubscriptionHistoryModel);
  }

  protected toDomain(
    doc: IDoctorSubscriptionHistory,
  ): DoctorSubscriptionHistory {
    return DoctorSubscriptionHistoryPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(
    entity: DoctorSubscriptionHistory,
  ): Partial<IDoctorSubscriptionHistory> {
    return DoctorSubscriptionHistoryPersistenceMapper.toPersistence(entity);
  }

  async findByDoctorId(doctorId: string): Promise<DoctorSubscriptionHistory[]> {
    const docs = await DoctorSubscriptionHistoryModel.find({
      doctorId: new Types.ObjectId(doctorId),
    }).sort({ performedAt: -1 });

    return docs.map((doc) =>
      this.toDomain(doc.toObject() as IDoctorSubscriptionHistory),
    );
  }

  async findBySubscriptionId(
    subscriptionId: string,
  ): Promise<DoctorSubscriptionHistory[]> {
    const docs = await DoctorSubscriptionHistoryModel.find({
      subscriptionId: new Types.ObjectId(subscriptionId),
    }).sort({ performedAt: -1 });

    return docs.map((doc) =>
      this.toDomain(doc.toObject() as IDoctorSubscriptionHistory),
    );
  }
}
