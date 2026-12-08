import type {
  SubscriptionPeriodDto,
  SubscriptionPeriodResponseDto,
} from "../../../dto/doctor-subscription.dto.ts";

export interface ISubscriptionPeriodCalculationService {
  execute(data: SubscriptionPeriodDto): SubscriptionPeriodResponseDto;
}
