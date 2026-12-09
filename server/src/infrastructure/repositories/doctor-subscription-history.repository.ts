import { BaseRepository } from "./base/base.repository.ts";
import type {
  FindPaginatedSubscriptionHistoryOptions,
  IDoctorSubscriptionHistoryRepository,
} from "../../domain/repositories/i-doctor-subscription-history.repository.ts";
import { DoctorSubscriptionHistory } from "../../domain/entities/doctor-subscription-history.entity.ts";
import type { IDoctorSubscriptionHistory } from "../models/doctor-subscription-history/doctor-subscription-history.types.ts";
import DoctorSubscriptionHistoryModel from "../models/doctor-subscription-history/doctor-subscription-history.model.ts";
import { Types } from "mongoose";
import { DoctorSubscriptionHistoryPersistenceMapper } from "../mappers/doctor-subscription-history.persistence-mapper.ts";
import type { PaginatedResult } from "../../domain/types/shared.types.ts";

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

  async findPaginatedByDoctorId(
    doctorId: string,
    options: FindPaginatedSubscriptionHistoryOptions,
  ): Promise<PaginatedResult<DoctorSubscriptionHistory>> {
    const filter: Record<string, unknown> = {
      doctorId: new Types.ObjectId(doctorId),
    };

    if (options.status && options.status !== "ALL") {
      if (options.status === "PAID") {
        filter.status = "SUCCESS";
      } else if (options.status === "FAILED") {
        filter.status = "FAILED";
      } else {
        filter.status = options.status;
      }
    }

    const trimmedSearch = options.search?.trim();
    if (trimmedSearch) {
      const escaped = trimmedSearch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [
        { planName: regex },
        { transactionId: regex },
        { paymentMethod: regex },
        { description: regex },
      ];
    }

    return this.paginate(filter, {
      page: options.page,
      limit: options.limit,
      sort: { performedAt: -1 },
    });
  }
}
