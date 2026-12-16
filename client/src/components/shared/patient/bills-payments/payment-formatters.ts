import type {
  PaymentPurpose,
  PaymentSource,
  PaymentStatus,
} from "@/types/patient/payment/patient-payment.types";

export function formatCurrency(amount: number, currency = "INR"): string {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export function formatPaymentDate(
  dateString: string | null | undefined,
): string {
  if (!dateString) return "—";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getPurposeLabel(purpose: PaymentPurpose): string {
  switch (purpose) {
    case "APPOINTMENT":
      return "Appointment";
    case "WALLET_TOPUP":
      return "Wallet Top-Up";
    case "SUBSCRIPTION":
      return "Subscription";
    default:
      return purpose;
  }
}

export function getSourceLabel(source: PaymentSource): string {
  switch (source) {
    case "RAZORPAY":
      return "Razorpay";
    case "WALLET":
      return "Clinic Wallet";
    default:
      return source;
  }
}

export function getStatusLabel(status: PaymentStatus): string {
  switch (status) {
    case "PAID":
      return "Paid";
    case "PENDING":
      return "Pending";
    case "FAILED":
      return "Failed";
    case "REFUNDED":
      return "Refunded";
    case "PARTIALLY_REFUNDED":
      return "Partially Refunded";
    default:
      return status;
  }
}
