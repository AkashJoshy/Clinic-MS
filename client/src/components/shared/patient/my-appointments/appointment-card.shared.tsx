import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Video,
  Building2,
  Hash,
  CreditCard,
  FileText,
  Stethoscope,
  AlertCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Appointment, AppointmentPaymentStatus, AppointmentStatus } from "@/types/appointment.types";


interface AppointmentCardProps {
  appointment: Appointment;
  index?: number;
}

const STATUS_STYLES: Record<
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

const PAYMENT_STATUS_STYLES: Record<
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

function formatDate(dateStr: string) {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatCurrency(amount: number, currency: string) {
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

function getInitials(name?: string) {
  if (!name) return "DR";
  return name
    .replace(/^Dr\.?\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const AppointmentCard = ({ appointment, index = 0 }: AppointmentCardProps) => {
  const statusStyle = STATUS_STYLES[appointment.status] ?? STATUS_STYLES.PENDING;
  const paymentStyle =
    PAYMENT_STATUS_STYLES[appointment.paymentStatus] ??
    PAYMENT_STATUS_STYLES.PENDING;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      className="bg-white border border-gray-200/80 rounded-xl p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-gray-300/80 transition-all duration-200"
    >
      {/* Top Bar: Appointment Number, Token & Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-800 bg-gray-100/90 px-2.5 py-1 rounded-md">
            <Hash size={12} className="text-gray-500" />
            {appointment.appointmentNumber}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
            Token #{appointment.tokenNumber}
          </span>
        </div>

        <Badge
          variant="outline"
          className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border",
            statusStyle.badgeClass,
          )}
        >
          <span className={cn("w-1.5 h-1.5 rounded-full", statusStyle.dotClass)} />
          {statusStyle.label}
        </Badge>
      </div>

      {/* Main Body */}
      <div className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        {/* Doctor & Clinic Info */}
        <div className="flex items-start gap-4 min-w-0">
          {appointment.doctorProfilePicture ? (
            <img
              src={appointment.doctorProfilePicture || `${import.meta.env.BASE_URL} + ${import.meta.env.VITE_DEFAULT_USER_PROFILE_IMAGE}` }
              alt={appointment.doctorName ?? "Doctor"}
              className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-xl object-cover object-top bg-gray-100 shrink-0 border border-gray-100"
            />
          ) : (
            <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-xl bg-primary/10 text-primary flex items-center justify-center font-semibold text-lg shrink-0 border border-primary/15">
              {getInitials(appointment.doctorName)}
            </div>
          )}

          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-gray-900 truncate">
                {appointment.doctorName ?? "Assigned Specialist"}
              </h3>
              {appointment.doctorSpecialization && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary bg-primary/8 px-2 py-0.5 rounded-md">
                  <Stethoscope size={11} />
                  {appointment.doctorSpecialization}
                </span>
              )}
            </div>

            {appointment.clinicName && (
              <p className="flex items-center gap-1.5 text-xs text-gray-500">
                <Building2 size={13} className="text-gray-400 shrink-0" />
                <span className="truncate">{appointment.clinicName}</span>
              </p>
            )}

            {/* Schedule & Mode Pills */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-gray-600">
              <span className="inline-flex items-center gap-1.5 font-medium text-gray-700">
                <Calendar size={13} className="text-primary" />
                {formatDate(appointment.date)}
              </span>

              <span className="inline-flex items-center gap-1.5">
                {appointment.mode === "ONLINE" ? (
                  <>
                    <Video size={13} className="text-primary" />
                    <span>Online Consultation</span>
                  </>
                ) : (
                  <>
                    <Building2 size={13} className="text-primary" />
                    <span>In-Clinic Visit</span>
                  </>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Fee & Payment Summary */}
        <div className="flex sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-2.5 lg:text-right shrink-0 bg-gray-50/70 lg:bg-transparent p-3 lg:p-0 rounded-lg border border-gray-100 lg:border-0">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-gray-400 font-medium">
              Consultation Fee
            </p>
            <p className="text-lg font-bold text-gray-900">
              {formatCurrency(appointment.consultationFee, appointment.currency)}
            </p>
          </div>

          <div className="flex flex-wrap items-center lg:justify-end gap-1.5">
            <Badge
              variant="outline"
              className={cn(
                "text-[11px] font-medium px-2 py-0.5 rounded-md border",
                paymentStyle.className,
              )}
            >
              {paymentStyle.label}
            </Badge>
            <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 bg-white lg:bg-gray-50 border border-gray-200/80 px-2 py-0.5 rounded-md">
              <CreditCard size={11} className="text-gray-400" />
              {appointment.paymentSource}
            </span>
          </div>
        </div>
      </div>

      {/* Reason / Notes / Cancellation Footer */}
      {(appointment.reason ||
        appointment.notes ||
        appointment.cancellationReason) && (
        <div className="pt-3.5 border-t border-gray-100 space-y-1.5 text-xs">
          {appointment.reason && (
            <p className="flex items-start gap-2 text-gray-600">
              <FileText size={13} className="text-gray-400 mt-0.5 shrink-0" />
              <span>
                <span className="font-medium text-gray-700">Reason: </span>
                {appointment.reason}
              </span>
            </p>
          )}
          {appointment.cancellationReason && (
            <p className="flex items-start gap-2 text-rose-600">
              <AlertCircle size={13} className="mt-0.5 shrink-0" />
              <span>
                <span className="font-medium">Cancellation reason: </span>
                {appointment.cancellationReason}
              </span>
            </p>
          )}
        </div>
      )}
    </motion.article>
  );
};

export default AppointmentCard;
