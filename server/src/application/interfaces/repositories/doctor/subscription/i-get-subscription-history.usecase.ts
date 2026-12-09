import type {
  GetDoctorSubscriptionHistoryQueryDto,
  GetDoctorSubscriptionHistoryResponseDto,
} from "../../../../dto/doctor-subscription.dto.ts";

export interface IGetSubscriptionHistoryUseCase {
  execute(
    query: GetDoctorSubscriptionHistoryQueryDto,
  ): Promise<GetDoctorSubscriptionHistoryResponseDto>;
}
