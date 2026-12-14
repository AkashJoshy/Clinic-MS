import type { PaymentMethod, WalletBalance } from "@/types/shared/wallet.types";
import type {
  AvailablePlanOption,
  CancellationReason,
  DoctorSubscription,
} from "./doctor-subscription.types";
import type { BillingCycle } from "@/types/admin/admin-settings.types";
import type { SubscriptionPlan } from "@/types/admin/subscription.types";
import type { Doctor } from "../doctor.types";

export interface SubscriptionUpgradeModalProps {
  plan: AvailablePlanOption | null;
  currentSubscription?: DoctorSubscription | null;
  isOpen: boolean;
  creditAmount: number;
  payableAmount: number;
  currentPlanName: string;
  onClose: () => void;
  onWalletPay: () => void;
  onOnlinePay?: () => void;
  isOnlineProcessing?: boolean;
  isDark: boolean;
  walletDetails: WalletBalance | null;
}

export interface SubscriptionWalletPaymentModalProps {
  plan: AvailablePlanOption | null;
  currentSubscription: DoctorSubscription | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmPayment: (
    plan: AvailablePlanOption,
    payableAmount: number,
  ) => Promise<void> | void;
  walletDetails: WalletBalance | null;
  creditAmount: number;
  payableAmount: number;
  isDark: boolean;
}

export interface SubscriptionCancelModalProps {
  subscription: DoctorSubscription | null;
  isOpen: boolean;
  isDark: boolean;
  onClose: () => void;
  onConfirmCancel: (reason: CancellationReason, message?: string) => void;
  onDisableAutoRenewInstead: () => void;
}

export interface ManagePaymentMethodModalProps {
  subscription: DoctorSubscription | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdatePaymentMethod: (brand: string, last4: string, expiry: string) => void;
  isDark: boolean;
}

export interface SubscriptionPaymentModalProps {
  plan: AvailablePlanOption | null;
  currentSubscription: DoctorSubscription | null;
  walletBalance: number;
  isOpen: boolean;
  onClose: () => void;
  onPayWithWallet: (
    plan: AvailablePlanOption,
    cycle: BillingCycle,
    amount: number,
  ) => void;
  onAddMoneyWithRazorpay: (
    plan: AvailablePlanOption,
    cycle: BillingCycle,
    amount: number,
  ) => void;
}

export interface BuySubscriptionWithWalletData {
  planId: SubscriptionPlan["id"];
  doctorId: Doctor["id"];
  paymentMethod: PaymentMethod;
  payableAmount: number;
}

export interface CreateSubscriptionRazorpayOrderData {
  doctorId: string;
  planId: string;
}

export interface VerifySubscriptionRazorpayData {
  doctorId: string;
  planId: string;
  status: "SUCCESS" | "FAILED";
  orderDetails: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
  };
}

export interface CancelSubscriptionData {
  doctorId: string;
  planId: SubscriptionPlan["id"];
  cancellationReason: string;
  cancellationMessage: String;
}

export interface SubscriptionPlanCardProps {
  plan: AvailablePlanOption;
  billingCycle: BillingCycle;
  isCurrent: boolean;
  onSelectPlan: (plan: AvailablePlanOption) => void;
  isDark: boolean;
}

export interface SubscriptionPaymentOptionsProps {
  plan: AvailablePlanOption;
  balance: number;
  total: number;
  shortfall: number;
  hasSufficientBalance: boolean;
  isProcessing: boolean;
  onPayWithWallet: () => void;
  onAddMoneyWithRazorpay: () => void;
}

export interface SubscriptionAdjustmentSummaryProps {
  selectedPrice: number;
  currentPrice: number;
  hasExistingSubscription: boolean;
  amountToPay: number;
  creditEstimate: number;
  projectedBalance: number;
  isDowngrade: boolean;
  isUpgrade: boolean;
  formatINR: (amount: number) => string;
}