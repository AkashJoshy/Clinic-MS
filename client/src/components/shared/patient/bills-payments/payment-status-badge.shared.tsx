import { cn } from "@/lib/utils";
import type {
  PaymentStatus,
  PaymentStatusBadgeProps,
} from "@/types/patient/payment/patient-payment.types";
import { getStatusLabel } from "./payment-formatters";

const STATUS_STYLES: Record<PaymentStatus, string> = {
  PAID: "bg-emerald-50 text-emerald-700 border-emerald-200",
  PENDING: "bg-amber-50 text-amber-700 border-amber-200",
  FAILED: "bg-rose-50 text-rose-700 border-rose-200",
  REFUNDED: "bg-sky-50 text-sky-700 border-sky-200",
  PARTIALLY_REFUNDED: "bg-indigo-50 text-indigo-700 border-indigo-200",
};

const DOT_STYLES: Record<PaymentStatus, string> = {
  PAID: "bg-emerald-500",
  PENDING: "bg-amber-500",
  FAILED: "bg-rose-500",
  REFUNDED: "bg-sky-500",
  PARTIALLY_REFUNDED: "bg-indigo-500",
};

const PaymentStatusBadge = ({ status, className }: PaymentStatusBadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        STATUS_STYLES[status],
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", DOT_STYLES[status])} />
      {getStatusLabel(status)}
    </span>
  );
};

export default PaymentStatusBadge;
