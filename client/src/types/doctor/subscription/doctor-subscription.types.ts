import type { BillingCycle } from "@/types/admin/admin-settings.types";
import type { PaymentMethod } from "@/types/shared/wallet.types";
import type { BILLING_CYCLES } from "@/constants/doctor-subscription.constant";

export interface DoctorSubscription {
  id: string;
  doctorId: string;
  planId: string;
  status: DoctorSubscriptionStatus;
  billingCycle: BillingCycle;
  price: number;
  currency: string;
  features: SubscriptionFeature[];
  startedAt: string | null;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  autoRenew: boolean;
  paymentMethod: PaymentMethod;
  cancelledAt: string | null;
  cancellationReason: CancellationReason | null;
  cancellationMessage: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface DoctorSubscriptionUsage {
  consultations: QuotaMetric;
  staffAccounts: QuotaMetric;
  cloudStorageGb: QuotaMetric;
  telehealthMinutes: QuotaMetric;
}

export interface QuotaMetric {
  used: number;
  total: number;
  unit: string;
}

export type BillingCycles = (typeof BILLING_CYCLES)[number];

export type CancellationReason =
  | "TOO_EXPENSIVE"
  | "TEMPORARILY_CLOSING_CLINIC"
  | "MISSING_FEATURES"
  | "SWITCHING_PLATFORM"
  | "OTHER";

export type DoctorSubscriptionStatus =
  | "ACTIVE"
  | "EXPIRING_SOON"
  | "PAST_DUE"
  | "CANCELLED";

export interface SubscriptionFeature {
  id: string;
  name: string;
  isIncluded: boolean;
  note?: string;
}

export type HistoryItemStatus = "PAID" | "PENDING" | "FAILED" | "REFUNDED";

export interface SubscriptionHistory {
  id: string;
  planName: string;
  billingCycle: BillingCycle;
  amount: number;
  taxAmount: number;
  totalAmount: number;
  currency: string;
  paidAt: string;
  periodStart: string;
  periodEnd: string;
  paymentMethod: string;
  transactionId: string;
  status: HistoryItemStatus;
  customerName?: string;
  customerEmail?: string;
  clinicName?: string;
  clinicGstin?: string;
}

export interface GetSubscriptionHistoryQueryParams {
  page: number;
  limit?: number;
  search?: string;
  status?: "ALL" | HistoryItemStatus;
}

export interface SubscriptionHistoryPaginatedResponse {
  data: SubscriptionHistory[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface AvailablePlanOption {
  id: string;
  name: string;
  tagline: string;
  description?: string;
  billingCycle: BillingCycle;
  price: number;
  currency: string;
  features: SubscriptionFeature[];
  colorTheme?: string;
  badgeText?: string;
  isPopular?: boolean;
}
export interface SubscriptionChangeOption {
  planId: string;
  planName: string;
  billingCycle: BillingCycle;
  changeType: "UPGRADE" | "DOWNGRADE";
  currency: string;
  price: number;
  payableAmount: number;
  unusedSubscriptionCredit: number;
  features: SubscriptionFeature[];
}

export interface SubscriptionHeaderProps {
  subscription: DoctorSubscription | null;
  onOpenUpgradeModal: () => void;
  onOpenPaymentMethods: () => void;
  isDark: boolean;
}

export interface CurrentPlanCardProps {
  subscription: DoctorSubscription | null;
  onToggleAutoRenew: () => void;
  onOpenCancelModal: () => void;
  onOpenPaymentMethods: () => void;
  isLoading: boolean;
  isDark: boolean;
}

export interface SubscriptionPlanFeaturesListProps {
  features: SubscriptionFeature[];
  planName: string;
  isDark: boolean;
}

export interface SubscriptionPlansGridProps {
  plans: AvailablePlanOption[] | null;
  currentSubscription: DoctorSubscription | null;
  billingCycle: BillingCycles;
  onBillingCycleChange: (cycle: BillingCycles) => void;
  onSelectPlan: (plan: AvailablePlanOption) => void;
  isDark: boolean;
}

export interface SubscriptionHistoryTableProps {
  history: SubscriptionHistory[];
  totalCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: "ALL" | HistoryItemStatus;
  onStatusFilterChange: (status: "ALL" | HistoryItemStatus) => void;
  onResetFilters: () => void;
  onViewInvoice: (item: SubscriptionHistory) => void;
  onDownloadInvoice: (item: SubscriptionHistory) => void;
  isDark: boolean;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  isLoading?: boolean;
}

export interface SubscriptionInvoiceModalProps {
  invoice: SubscriptionHistory | null;
  isOpen: boolean;
  onClose: () => void;
  onDownload: (invoice: SubscriptionHistory) => void;
  isDark: boolean;
}

export interface SubscriptionUsageMetricsProps {
  usage: DoctorSubscriptionUsage | null;
  isDark: boolean;
}

export interface SubscriptionHistoryRowProps {
  item: SubscriptionHistory;
  onViewInvoice: (item: SubscriptionHistory) => void;
  onDownloadInvoice: (item: SubscriptionHistory) => void;
  isDark: boolean;
}

export interface SubscriptionDetails {
  subscriptionId: string | null;
  startedAt: Date;
  expiredAt: Date;
  status: boolean;
}

export type Subscription = {
  current: SubscriptionDetails | null;
  history: SubscriptionDetails[];
};
