export type PaymentPurpose = "APPOINTMENT" | "SUBSCRIPTION" | "WALLET_TOPUP";
export type PaymentSource = "RAZORPAY" | "WALLET";
export type PaymentStatus =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "REFUNDED"
  | "PARTIALLY_REFUNDED";

export type PatientPaymentFilterStatus = "ALL" | "PAID" | "UNPAID";

export interface GetPatientPaymentsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: PatientPaymentFilterStatus;
}

export interface PatientPaymentItem {
  id: string | null;
  userId: string;
  purpose: PaymentPurpose;
  referenceId: string;
  referenceLabel?: string;
  source: PaymentSource;
  amount: number;
  refundedAmount: number;
  currency: string;
  status: PaymentStatus;
  orderId: string | null;
  transactionId: string | null;
  paidAt: string | null;
  failedAt: string | null;
  refundedAt: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface PatientPaymentsSummary {
  totalPaidAmount: number;
  pendingAmount: number;
  totalRefundedAmount: number;
  totalBills: number;
  statusCounts: {
    all: number;
    paid: number;
    unpaid: number;
  };
}

export interface PatientPaymentsResponse {
  data: PatientPaymentItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  summary: PatientPaymentsSummary;
}

export interface BillsSummaryCardsProps {
  summary: PatientPaymentsSummary;
  isLoading?: boolean;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  isDark?: boolean;
}

export interface FilterTabOption<T extends string> {
  label: string;
  value: T;
  count?: number;
}

export interface FilterTabsProps<T extends string> {
  options: FilterTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  isDark?: boolean;
}

export interface PaymentListProps {
  payments: PatientPaymentItem[];
  isLoading: boolean;
  isError: boolean;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  onRetry: () => void;
  onSelectPayment: (payment: PatientPaymentItem) => void;
}

export interface PaymentListItemProps {
  payment: PatientPaymentItem;
  onSelect: (payment: PatientPaymentItem) => void;
}

export interface PaymentStatusBadgeProps {
  status: PaymentStatus;
  className?: string;
}

export interface PaymentDetailsModalProps {
  payment: PatientPaymentItem | null;
  onClose: () => void;
}
