import { motion } from "framer-motion";
import {
  Calendar,
  Video,
  Building2,
  Hash,
  CreditCard,
  FileText,
  Stethoscope,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDate } from "@/helpers/wallet.helper";
import { formatCurrency } from "../appointment-details/appointment-details.utils";
import type {
  AppointmentPaymentStatus,
  AppointmentStatus,
} from "@/types/doctor/appointment/appointment.types";
import type { AppointmentCardProps } from "@/types/shared/appointment-details.types";

const STATUS_STYLES: Record<
  AppointmentStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  PENDING: {
    label: "Pending",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotClass: "bg-amber-500",
  },
  PENDING_PAYMENT: {
    label: "Pending Payment",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    dotClass: "bg-orange-500",
  },
  PENDING_CONFIRMATION: {
    label: "Awaiting Confirmation",
    badgeClass: "bg-yellow-50 text-yellow-700 border-yellow-200",
    dotClass: "bg-yellow-500",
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

const DEFAULT_PROFILE_IMAGE = `${
  import.meta.env.BASE_URL
}${import.meta.env.VITE_DEFAULT_USER_PROFILE_IMAGE}`;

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
  const statusStyle =
    STATUS_STYLES[appointment.status] ?? STATUS_STYLES.PENDING;

  const paymentStyle =
    PAYMENT_STATUS_STYLES[appointment.paymentStatus] ??
    PAYMENT_STATUS_STYLES.PENDING;

  const doctorName = appointment.doctorName ?? "Assigned Specialist";

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      className="group overflow-hidden rounded-xl border border-gray-200/80 bg-white p-3.5 shadow-xs transition-all duration-200 hover:border-gray-300/80 hover:shadow-md sm:rounded-2xl sm:p-5 lg:p-6"
    >
      <Link
        to={`/patient/appointments/${appointment.id}`}
        className="block rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-gray-100 pb-3.5 sm:gap-3 sm:pb-4">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-gray-100/90 px-2 py-1 text-[11px] font-semibold text-gray-800 sm:px-2.5 sm:text-xs">
              <Hash size={12} className="shrink-0 text-gray-500" />
              <span className="truncate">{appointment.appointmentNumber}</span>
            </span>

            <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary sm:px-2.5 sm:text-xs">
              Token #{appointment.tokenNumber}
            </span>
          </div>

          <Badge
            variant="outline"
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium sm:text-xs",
              statusStyle.badgeClass,
            )}
          >
            <span
              className={cn(
                "size-1.5 shrink-0 rounded-full",
                statusStyle.dotClass,
              )}
            />
            {statusStyle.label}
          </Badge>
        </div>

        <div className="flex flex-col gap-4 py-4 sm:gap-5 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-start gap-3 sm:gap-4">
            <img
              src={appointment.doctorProfilePicture || DEFAULT_PROFILE_IMAGE}
              alt={doctorName}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = DEFAULT_PROFILE_IMAGE;
              }}
              className="size-12 shrink-0 rounded-xl border border-gray-100 bg-gray-100 object-cover object-top sm:size-16 sm:rounded-xl lg:size-[72px]"
            />

            <div className="min-w-0 flex-1 space-y-1.5 sm:space-y-2">
              <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
                <h3 className="min-w-0 max-w-full truncate text-sm font-semibold text-gray-900 transition-colors group-hover:text-primary sm:text-base">
                  {doctorName}
                </h3>

                {appointment.doctorSpecialization && (
                  <span className="inline-flex max-w-full items-center gap-1 rounded-md bg-primary/8 px-2 py-0.5 text-[10px] font-medium text-primary sm:text-xs">
                    <Stethoscope size={11} className="shrink-0" />
                    <span className="truncate">
                      {appointment.doctorSpecialization}
                    </span>
                  </span>
                )}
              </div>

              {appointment.clinicName && (
                <p className="flex min-w-0 items-center gap-1.5 text-xs text-gray-500 sm:text-sm">
                  <Building2 size={13} className="shrink-0 text-gray-400" />
                  <span className="truncate">{appointment.clinicName}</span>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 text-[11px] text-gray-600 sm:gap-x-4 sm:text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-gray-700">
                  <Calendar size={13} className="shrink-0 text-primary" />
                  {formatDate(appointment.date)}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  {appointment.mode === "ONLINE" ? (
                    <>
                      <Video size={13} className="shrink-0 text-primary" />
                      <span>Online Consultation</span>
                    </>
                  ) : (
                    <>
                      <Building2 size={13} className="shrink-0 text-primary" />
                      <span>In-Clinic Visit</span>
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-start gap-2.5 rounded-xl border border-gray-100 bg-gray-50/70 p-3 sm:p-3.5 lg:items-end lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0">
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400 sm:text-[11px]">
                Consultation Fee
              </p>

              <p className="mt-0.5 text-base font-bold tabular-nums text-gray-900 sm:text-lg">
                {formatCurrency(
                  appointment.consultationFee,
                  appointment.currency,
                )}
              </p>
            </div>

            <div className="flex w-full min-w-0 flex-wrap items-center justify-start gap-1.5 lg:justify-end">
              <Badge
                variant="outline"
                className={cn(
                  "shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-medium sm:text-[11px]",
                  paymentStyle.className,
                )}
              >
                {paymentStyle.label}
              </Badge>

              <span className="inline-flex min-w-0 max-w-full items-center gap-1 rounded-md border border-gray-200/80 bg-white px-2 py-0.5 text-[10px] text-gray-500 sm:text-[11px] lg:bg-gray-50">
                <CreditCard size={11} className="shrink-0 text-gray-400" />
                <span className="truncate">{appointment.paymentSource}</span>
              </span>
            </div>
          </div>
        </div>

        {(appointment.reason || appointment.cancellationReason) && (
          <div className="space-y-2 border-t border-gray-100 pt-3.5 text-xs sm:pt-4">
            {appointment.reason && (
              <p className="flex items-start gap-2 text-gray-600">
                <FileText size={13} className="mt-0.5 shrink-0 text-gray-400" />

                <span className="min-w-0 break-words">
                  <span className="font-medium text-gray-700">Reason: </span>
                  {appointment.reason}
                </span>
              </p>
            )}

            {appointment.cancellationReason && (
              <p className="flex items-start gap-2 text-rose-600">
                <AlertCircle size={13} className="mt-0.5 shrink-0" />

                <span className="min-w-0 break-words">
                  <span className="font-medium">Cancellation reason: </span>
                  {appointment.cancellationReason}
                </span>
              </p>
            )}
          </div>
        )}
      </Link>
    </motion.article>
  );
};

export default AppointmentCard;
