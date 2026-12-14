import type {
  AppointmentPaymentStatus,
  AppointmentStatus,
} from "@/types/patient/patient.types";

export const STATUS_BADGE_MAP: Record<
  AppointmentStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  PENDING: {
    label: "Pending",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotClass: "bg-amber-500",
  },
  CONFIRMED: {
    label: "Confirmed",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dotClass: "bg-emerald-500",
  },
  COMPLETED: {
    label: "Completed",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    dotClass: "bg-blue-500",
  },
  CANCELLED: {
    label: "Cancelled",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
    dotClass: "bg-rose-500",
  },
  EXPIRED: {
    label: "Expired",
    badgeClass: "bg-gray-100 text-gray-600 border-gray-200",
    dotClass: "bg-gray-400",
  },
  NO_SHOW: {
    label: "No Show",
    badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
    dotClass: "bg-slate-400",
  },
};

export const PAYMENT_STATUS_MAP: Record<
  AppointmentPaymentStatus,
  { label: string; className: string }
> = {
  PAID: {
    label: "Paid",
    className: "text-emerald-700 bg-emerald-50 border-emerald-200",
  },
  PENDING: {
    label: "Payment Pending",
    className: "text-amber-700 bg-amber-50 border-amber-200",
  },
  FAILED: {
    label: "Payment Failed",
    className: "text-rose-700 bg-rose-50 border-rose-200",
  },
  REFUNDED: {
    label: "Refunded",
    className: "text-indigo-700 bg-indigo-50 border-indigo-200",
  },
};

export function formatAppointmentDate(dateStr?: string | null) {
  if (!dateStr) return "—";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(value?: string | Date | null) {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatCurrency(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

export function getInitials(name?: string) {
  if (!name) return "DR";
  return name
    .replace(/^Dr\.?\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
