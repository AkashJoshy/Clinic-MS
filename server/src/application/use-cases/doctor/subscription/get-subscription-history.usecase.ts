import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IDoctorSubscriptionHistoryRepository } from "../../../../domain/repositories/i-doctor-subscription-history.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type {
  DoctorSubscriptionHistoryItemDto,
  GetDoctorSubscriptionHistoryQueryDto,
  GetDoctorSubscriptionHistoryResponseDto,
} from "../../../dto/doctor-subscription.dto.ts";
import type { IGetSubscriptionHistoryUseCase } from "../../../interfaces/repositories/doctor/subscription/i-get-subscription-history.usecase.ts";
import { DoctorSubscriptionHistoryMapper } from "../../../mappers/doctor/subscription-history.mapper.ts";

export class GetSubscriptionHistoryUseCase implements IGetSubscriptionHistoryUseCase {
  constructor(
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _doctorSubscriptionHistoryRepository: IDoctorSubscriptionHistoryRepository,
  ) {}

  async execute(
    query: GetDoctorSubscriptionHistoryQueryDto,
  ): Promise<GetDoctorSubscriptionHistoryResponseDto> {
    const doctor = await this._doctorRepository.findOneBy({
      userId: query.userId,
    });

    if (!doctor || !doctor.id) {
      throw new NotFoundError("Doctor");
    }

    const page = Math.max(1, query.page || 1);
    const limit = Math.min(50, Math.max(1, query.limit || 5));

    const paginated =
      await this._doctorSubscriptionHistoryRepository.findPaginatedByDoctorId(
        doctor.id,
        {
          page,
          limit,
          search: query.search,
          status: query.status,
        },
      );

    const data: DoctorSubscriptionHistoryItemDto[] = paginated.data.map(
      (item) => {
        const performedAtIso = item.performedAt.toISOString();

        return {
          id: item.id ?? "",
          planName: item.planName,
          billingCycle: item.billingCycle,
          amount: item.price,
          taxAmount: 0,
          totalAmount: item.price,
          currency: item.currency === "INR" ? "₹" : item.currency,
          paidAt: performedAtIso,
          periodStart: performedAtIso,
          periodEnd: performedAtIso,
          paymentMethod: item.paymentMethod ?? "N/A",
          transactionId: item.transactionId ?? "N/A",
          status: item.status === "SUCCESS" ? "PAID" : "FAILED",
        };
      },
    );

    return DoctorSubscriptionHistoryMapper.toDoctorSubscriptionHistoryResponse(
      data,
      paginated,
    );
  }
}
