import type { RouteRoleProps } from "@/types/auth/auth.types";
import type { TransactionType, WalletTransactionSource, WalletTransactionStatus, WalletTransactionType } from "./wallet.types";
import type { PaymentStatus } from "../common/common.types";
import type { RazorpaySuccessResponse } from "@/types/razorpay";

export interface WalletOwnerPayload {
  ownerRole: RouteRoleProps;
  id: string;
}

export interface GetWalletTransactionsParams extends WalletOwnerPayload {
  page?: number;
  limit?: number;
  type?: WalletTransactionType | "ALL";
  status?: WalletTransactionStatus | "ALL";
  source?: WalletTransactionSource | "ALL";
  search?: string;
}

export interface CreateWalletTopUpOrderPayload {
  amount: number;
  authRole: RouteRoleProps;
  transactionType: TransactionType;
}

export interface verifyPaymentMutationPayload {
  status: PaymentStatus;
  orderDetails: RazorpaySuccessResponse;
  authRole: RouteRoleProps;
}
