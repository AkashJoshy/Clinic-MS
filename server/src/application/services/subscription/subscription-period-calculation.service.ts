import type {
  SubscriptionPeriodDto,
  SubscriptionPeriodResponseDto,
} from "../../dto/doctor-subscription.dto.ts";
import type { ISubscriptionPeriodCalculationService } from "../../interfaces/services/subscription/i-subscription-period-calculation.service.ts";

export class SubscriptionPeriodCalculationService implements ISubscriptionPeriodCalculationService {
  private addCalendarMonths(date: Date, months: number): Date {
    const result = new Date(date);
    const originalDay = result.getDate();

    result.setDate(1);
    result.setMonth(result.getMonth() + months);

    const lastDayOfMonth = new Date(
      result.getFullYear(),
      result.getMonth() + 1,
      0,
    ).getDate();

    result.setDate(Math.min(originalDay, lastDayOfMonth));

    return result;
  }

  execute(data: SubscriptionPeriodDto): SubscriptionPeriodResponseDto {
    let endDate: Date | null = null;
    const { billingCycle, startDate } = data;

    switch (billingCycle) {
      case "MONTHLY":
        endDate = this.addCalendarMonths(startDate, 1);
        break;

      case "QUARTERLY":
        endDate = this.addCalendarMonths(startDate, 3);
        break;

      case "YEARLY":
        endDate = this.addCalendarMonths(startDate, 12);
        break;

      case "LIFETIME":
        endDate = null;
        break;
    }

    return { startDate, endDate };
  }
}
