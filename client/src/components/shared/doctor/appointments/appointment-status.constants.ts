import type {
  AppointmentPaymentStatus,
  AppointmentStatus,
} from "@/types/patient/appointment/patient-appointment.types";

export const DOCTOR_APPOINTMENT_STATUS_STYLES: Record<
  AppointmentStatus,
  {
    label: string;
    lightBadge: string;
    darkBadge: string;
    dotClass: string;
  }
> = {
  CONFIRMED: {
    label: "Confirmed",
    lightBadge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    darkBadge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    dotClass: "bg-emerald-500",
  },
  PENDING: {
    label: "Pending",
    lightBadge: "bg-amber-50 text-amber-700 border-amber-200",
    darkBadge: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    dotClass: "bg-amber-500",
  },
  COMPLETED: {
    label: "Completed",
    lightBadge: "bg-blue-50 text-blue-700 border-blue-200",
    darkBadge: "bg-blue-500/10 text-blue-300 border-blue-500/30",
    dotClass: "bg-blue-500",
  },
  CANCELLED: {
    label: "Cancelled",
    lightBadge: "bg-rose-50 text-rose-700 border-rose-200",
    darkBadge: "bg-rose-500/10 text-rose-300 border-rose-500/30",
    dotClass: "bg-rose-500",
  },
  EXPIRED: {
    label: "Expired",
    lightBadge: "bg-gray-100 text-gray-600 border-gray-200",
    darkBadge: "bg-white/5 text-slate-400 border-white/10",
    dotClass: "bg-gray-400",
  },
  NO_SHOW: {
    label: "No Show",
    lightBadge: "bg-slate-100 text-slate-600 border-slate-200",
    darkBadge: "bg-slate-500/10 text-slate-300 border-slate-500/30",
    dotClass: "bg-slate-400",
  },
};

export const DOCTOR_PAYMENT_STATUS_STYLES: Record<
  AppointmentPaymentStatus,
  { label: string; lightClass: string; darkClass: string }
> = {
  PAID: {
    label: "Paid",
    lightClass: "text-emerald-700 bg-emerald-50 border-emerald-200",
    darkClass: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30",
  },
  PENDING: {
    label: "Payment Pending",
    lightClass: "text-amber-700 bg-amber-50 border-amber-200",
    darkClass: "text-amber-300 bg-amber-500/10 border-amber-500/30",
  },
  FAILED: {
    label: "Payment Failed",
    lightClass: "text-rose-700 bg-rose-50 border-rose-200",
    darkClass: "text-rose-300 bg-rose-500/10 border-rose-500/30",
  },
  REFUNDED: {
    label: "Refunded",
    lightClass: "text-indigo-700 bg-indigo-50 border-indigo-200",
    darkClass: "text-indigo-300 bg-indigo-500/10 border-indigo-500/30",
  },
};
