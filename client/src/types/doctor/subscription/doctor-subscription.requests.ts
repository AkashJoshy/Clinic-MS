import type { SubscriptionPlan } from "@/types/admin/subscription-plan/subscription-plan.types";
import type { HistoryItemStatus } from "./doctor-subscription.types";
import type { Doctor } from "../doctor.types";
import type { PaymentMethod } from "@/types/shared/wallet/wallet.types";

export interface GetSubscriptionHistoryQueryParams {
  page: number;
  limit?: number;
  search?: string;
  status?: "ALL" | HistoryItemStatus;
}

export interface BuySubscriptionWithWalletPayload {
  planId: SubscriptionPlan["id"];
  doctorId: Doctor["id"];
  paymentMethod: PaymentMethod;
  payableAmount: number;
}

export interface CreateSubscriptionRazorpayOrderPayload {
  doctorId: string;
  planId: string;
}

export interface VerifySubscriptionRazorpayPayload {
  doctorId: string;
  planId: string;
  status: "SUCCESS" | "FAILED";
  orderDetails: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
  };
}

export interface CancelSubscriptionPayload {
  doctorId: string;
  planId: SubscriptionPlan["id"];
  cancellationReason: string;
  cancellationMessage: String;
}
