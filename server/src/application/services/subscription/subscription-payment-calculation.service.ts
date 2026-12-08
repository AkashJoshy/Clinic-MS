import { ResourceError } from "../../../domain/errors/resource.error.ts";
import type {
  SubscriptionPaymentCalculationDto,
  SubscriptionPaymentCalculationResponseDto,
} from "../../dto/doctor-subscription.dto.ts";
import type { ISubscriptionChangeCalculationService } from "../../interfaces/services/subscription/i-subscription-change-calculation.service.ts";
import type { ISubscriptionPaymentCalculationService } from "../../interfaces/services/subscription/i-subscription-payment-calculation.service.ts";

export class SubscriptionPaymentCalculationService implements ISubscriptionPaymentCalculationService {
  constructor(
    private readonly _subscriptionChangeCalculationService: ISubscriptionChangeCalculationService,
  ) {}

  private toPaise(amountInRupees: number): number {
    console.log(`Before Converting to paisa: ${amountInRupees} `);
    
    if (!Number.isFinite(amountInRupees) || amountInRupees < 0) {
      throw new ResourceError("Invalid subscription adjustment amount.");
    }

    const amountInPaise = Math.round(amountInRupees * 100);

    if (!Number.isFinite(amountInPaise)) {
      throw new ResourceError("Subscription adjustment amount is too large.");
    }

    return amountInPaise;
  }

  execute(
    data: SubscriptionPaymentCalculationDto,
  ): SubscriptionPaymentCalculationResponseDto {
    const { currentPlan, subscriptionPlan } = data;

    if (!currentPlan) {
      return {
        amount: this.toPaise(subscriptionPlan.price),
        doctorWalletType: "DEBIT",
        adminWalletType: "CREDIT",
      };
    }

    const calculation = this._subscriptionChangeCalculationService.execute({
      currentPrice: currentPlan.price,
      targetPrice: subscriptionPlan.price,
      billingCycle: currentPlan.billingCycle,
      currentPeriodStart: currentPlan.currentPeriodStart ?? null,
    });

    if (currentPlan.price < subscriptionPlan.price) {
      return {
        amount: this.toPaise(calculation.payableAmount),
        doctorWalletType: "DEBIT",
        adminWalletType: "CREDIT",
      };
    }

    if (currentPlan.price > subscriptionPlan.price) {
      return {
        amount: this.toPaise(calculation.unusedSubscriptionCredit),
        doctorWalletType: "CREDIT",
        adminWalletType: "DEBIT",
      };
    }

    return {
      amount: 0,
      doctorWalletType: null,
      adminWalletType: null,
    };
  }
}
