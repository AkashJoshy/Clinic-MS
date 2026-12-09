import { DoctorSubscriptionHistory } from "../../../domain/entities/doctor-subscription-history.entity.ts";
import type {
  CreateSubscriptionHistoryMapperDto,
  GetDoctorSubscriptionHistoryResponseDto,
} from "../../dto/doctor-subscription.dto.ts";

export class DoctorSubscriptionHistoryMapper {
  static toCreatePurchased(
    data: CreateSubscriptionHistoryMapperDto,
  ): DoctorSubscriptionHistory {
    const {
      doctorId,
      subscriptionPlan,
      previousSubscription,
      newSubscription,
    } = data;

    return DoctorSubscriptionHistory.createPurchased({
      id: null,
      doctorId,
      subscriptionId: newSubscription.id!,
      planId: subscriptionPlan.id,
      planName: subscriptionPlan.name,
      status: "SUCCESS",
      billingCycle: newSubscription.billingCycle,
      price: newSubscription.price,
      currency: newSubscription.currency,
      features: newSubscription.features,
      previousPlanId: previousSubscription?.planId ?? null,
      previousPlanName: previousSubscription
        ? "Previous subscription plan"
        : null,
      previousPrice: previousSubscription?.price ?? null,
      paymentMethod: newSubscription.paymentMethod,
      transactionId: data.transactionId ?? null,
      description: previousSubscription
        ? `Doctor ${previousSubscription.price < subscriptionPlan.price ? "upgraded" : "downgraded"} subscription to ${subscriptionPlan.name}`
        : `Doctor purchased ${subscriptionPlan.name} subscription`,
      metadata: null,
      performedAt: new Date(),
      createdAt: null,
    });
  }

  static toDoctorSubscriptionHistoryItemDto(
    item: DoctorSubscriptionHistory,
    performedAtIso: string
  ) {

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
  }

  static toDoctorSubscriptionHistoryResponse(
    data: GetDoctorSubscriptionHistoryResponseDto["data"],
    paginated: Omit<GetDoctorSubscriptionHistoryResponseDto, "data">,
  ) {
    return {
      data,
      total: paginated.total,
      page: paginated.page,
      limit: paginated.limit,
      totalPages: paginated.totalPages,
      hasNextPage: paginated.hasNextPage,
      hasPreviousPage: paginated.hasPreviousPage,
    };
  }
}
