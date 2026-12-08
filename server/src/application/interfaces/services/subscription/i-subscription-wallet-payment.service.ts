import type { ProcessSubscriptionWalletPaymentDto } from "../../../dto/doctor-subscription.dto.ts";

export interface ISubscriptionWalletPaymentService {
  execute(
    data: ProcessSubscriptionWalletPaymentDto,
  ): Promise<void>;
}
