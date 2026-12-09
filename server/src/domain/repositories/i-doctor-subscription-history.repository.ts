import type { DoctorSubscriptionHistory } from "../entities/doctor-subscription-history.entity.ts";
import type { PaginatedResult } from "../types/shared.types.ts";
import type { IBaseRepository } from "./i-base.repository.ts";

export interface FindPaginatedSubscriptionHistoryOptions {
  page: number;
  limit: number;
  search?: string | undefined;
  status?: "ALL" | "PAID" | "PENDING" | "FAILED" | "REFUNDED" | undefined;
}

export interface IDoctorSubscriptionHistoryRepository extends IBaseRepository<DoctorSubscriptionHistory> {
  findByDoctorId(doctorId: string): Promise<DoctorSubscriptionHistory[]>;

  findBySubscriptionId(
    subscriptionId: string,
  ): Promise<DoctorSubscriptionHistory[]>;

  findPaginatedByDoctorId(
    doctorId: string,
    options: FindPaginatedSubscriptionHistoryOptions,
  ): Promise<PaginatedResult<DoctorSubscriptionHistory>>;
}
