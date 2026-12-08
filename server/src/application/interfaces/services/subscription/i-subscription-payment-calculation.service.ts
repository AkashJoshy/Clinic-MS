import type {
  SubscriptionPaymentCalculationDto,
  SubscriptionPaymentCalculationResponseDto,
} from "../../../dto/doctor-subscription.dto.ts";

export interface ISubscriptionPaymentCalculationService {
  execute(
    data: SubscriptionPaymentCalculationDto,
  ): SubscriptionPaymentCalculationResponseDto;
}
