import type { RouteRoleProps } from "./auth.types";
import type { PaymentStatus } from "./common.types";
import type { RazorpaySuccessResponse } from "../razorpay";

export interface WalletOwnerParams {
  ownerRole: RouteRoleProps;
  id: string;
}

export interface GetWalletTransactionsParams extends WalletOwnerParams {
  page?: number;
  limit?: number;
  type?: WalletTransactionType | "ALL";
  status?: WalletTransactionStatus | "ALL";
  source?: WalletTransactionSource | "ALL";
  search?: string;
}

export interface WalletTransactionsPaginatedResponse {
  data: WalletTransaction[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AddMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBalanceUpdate: (
    newBalance: string,
    walletTransaction: WalletTransaction,
  ) => void;
  availableBalance: number;
  roleOverride: RouteRoleProps;
}

export interface CreateWalletTopUpOrderParams {
  amount: number;
  authRole: RouteRoleProps;
  transactionType: TransactionType;
}

export interface verifyPaymentMutationParams {
  status: PaymentStatus;
  orderDetails: RazorpaySuccessResponse;
  authRole: RouteRoleProps;
}

export type TransactionType = "credit" | "debit";
export type TransactionStatus = "completed" | "pending" | "failed";

export interface WalletStats {
  totalBalance: number;
  availableBalance: number;
  pendingSettlement: number;
  totalEarnings: number;
  totalSpent: number;
  earningsTrendPercent: number;
  currency: string;
}

export type TimeRange = "7D" | "1M" | "3M" | "1Y";

export interface ChartPoint {
  date: string;
  label: string;
  balance: number;
}

export type WalletOwnerType = "PATIENT" | "DOCTOR" | "ADMIN";

export type WalletStatus = "ACTIVE" | "LOCKED" | "CLOSED";

export interface Wallet {
  id: string | null;
  ownerId: string;
  ownerType: WalletOwnerType;
  balance: number;
  currency: "INR";
  status: WalletStatus;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export type FilterType =
  | "all"
  | "credit"
  | "debit"
  | "pending"
  | "completed"
  | "failed";

export interface AddMoneyFormData {
  amount: number;
  paymentMethod: "upi" | "card" | "netbanking";
  upiId?: string;
}

export interface WithdrawFormData {
  amount: number;
  bankAccountId: string;
  notes?: string;
}

export interface WalletSummaryCardsProps {
  stats: WalletStatus;
  wallet: Wallet;
}

export type WalletTransactionType = "CREDIT" | "DEBIT";

export interface WalletSummaryCardWithTheme extends WalletSummaryCardsProps {
  isDark?: boolean;
}

export interface WalletBalanceChartProps {
  isDark?: boolean;
}

export interface AddMoneyProps extends AddMoneyModalProps {
  isDark?: boolean;
}

export type WalletTransactionStatus =
  | "PENDING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED";

export type WalletTransactionSource =
  | "WALLET_TOPUP"
  | "APPOINTMENT_PAYMENT"
  | "APPOINTMENT_REFUND"
  | "SUBSCRIPTION_PAYMENT"
  | "PAYOUT"
  | "ADMIN_ADJUSTMENT";

export type PaymentMethod = "WALLET" | "RAZORPAY" | "BANK_TRANSFER" | "SYSTEM";

export type WalletTransaction = {
  id: string | null;
  walletId: string;
  ownerId: string;
  ownerType: WalletOwnerType;
  type: WalletTransactionType;
  amount: number;
  currency: "INR";
  source: WalletTransactionSource;
  paymentMethod: PaymentMethod;
  status: WalletTransactionStatus;
  referenceId: string | null;
  description: string;
  createdAt: Date | null;
  updatedAt: Date | null;
};

export interface WalletActivityProps {
  transactions: WalletTransaction[];
  totalTransactions?: number;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  isLoading?: boolean;
  isDark?: boolean;
}

export interface WalletBalanceCardProps {
  totalBalance: number;
  walletHolder?: string;
  maskedId?: string;
  trendPercent?: number;
}

export interface WalletBalance {
  balance: Wallet["balance"];
  currency: Wallet["currency"];
  status: Wallet["status"];
}

export interface WalletBalanceCardProps {
  balance: number;
  unavailable: boolean;
  isDark: boolean;
}

export interface WalletQuickActionsProps {
  onAddMoney: () => void;
  onWithdraw: () => void;
  onViewTransactions: () => void;
  onOpenStatements: () => void;
  onOpenPaymentMethods: () => void;
  isDark?: boolean;
}

export interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableBalance: number;
  onSuccessWithdraw: (newTxn: WalletTransaction, amount: number) => void;
  isDark?: boolean;
}

export interface TransactionDetailsModalProps {
  transaction: WalletTransaction | null;
  onClose: () => void;
  onDownloadReceipt: (txn: WalletTransaction) => void;
  isDark?: boolean;
}

export interface StatementModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark?: boolean;
}

export interface PaymentMethodsModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark?: boolean;
}