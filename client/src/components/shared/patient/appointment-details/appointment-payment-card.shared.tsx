import { useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  CreditCard,
  Receipt,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  formatCurrency,
  formatDateTime,
  PAYMENT_STATUS_MAP,
} from "./appointment-details.utils";
import type { AppointmentCardProps } from "@/types/patient-appointment.types";
import type { AppointmentPaymentCardProps } from "@/types/doctor-appointment.types";

function CopyableId({
  label,
  value,
  isDark,
}: {
  label: string;
  value: string;
  isDark: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
    }
  };

  return (
    <div className="flex min-w-0 items-center justify-between gap-3">
      <dt className={cn("shrink-0", isDark ? "text-slate-400" : "text-gray-500")}>
        {label}
      </dt>

      <dd className="flex min-w-0 items-center gap-1.5">
        <span
          title={value}
          className={cn(
            "max-w-37.5 truncate font-mono text-[11px] sm:max-w-50 lg:max-w-60",
            isDark ? "text-slate-300" : "text-gray-700",
          )}
        >
          {value}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${label}`}
          className={cn(
            "flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors",
            isDark
              ? "text-slate-400 hover:bg-slate-700 hover:text-slate-100"
              : "text-gray-400 hover:bg-gray-100 hover:text-gray-700",
          )}
        >
          {copied ? (
            <Check size={13} className="text-emerald-500" />
          ) : (
            <Copy size={13} />
          )}
        </button>
      </dd>
    </div>
  );
}

const AppointmentPaymentCard = ({
  appointment,
  isDark,
}: AppointmentPaymentCardProps) => {
  const paymentStyle =
    PAYMENT_STATUS_MAP[appointment.paymentStatus] ?? PAYMENT_STATUS_MAP.PENDING;

  const formattedFee = formatCurrency(
    appointment.consultationFee,
    appointment.currency,
  );

  const theme = {
    card: isDark
      ? "border-slate-700/70 bg-[#111f2e]"
      : "border-gray-200/80 bg-white",

    divider: isDark ? "border-slate-700/70" : "border-gray-100",

    heading: isDark ? "text-slate-100" : "text-gray-900",
    label: isDark ? "text-slate-400" : "text-gray-500",
    value: isDark ? "text-slate-200" : "text-gray-800",
    muted: isDark ? "text-slate-500" : "text-gray-400",

    summary: isDark
      ? "border-slate-700/70 bg-slate-800/40"
      : "border-gray-100 bg-gray-50/80",

    cancellation: isDark
      ? "border-rose-500/20 bg-rose-500/10 text-rose-400"
      : "border-rose-200/70 bg-rose-50/80 text-rose-700",

    cancellationReason: isDark ? "text-rose-300" : "text-rose-600",
    cancellationDate: isDark ? "text-rose-400/80" : "text-rose-500",
  };

  return (
    <section
      className={cn(
        "w-full min-w-0 space-y-4 rounded-xl border p-4 shadow-xs sm:p-5 lg:p-6",
        theme.card,
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-2 border-b pb-3",
          theme.divider,
        )}
      >
        <h2 className={cn("text-sm font-semibold", theme.heading)}>
          Payment & Billing
        </h2>

        <Badge
          variant="outline"
          className={cn(
            "shrink-0 rounded-md border px-2.5 py-1 text-[11px] font-medium",
            paymentStyle.className,
          )}
        >
          {paymentStyle.label}
        </Badge>
      </div>

      <div
        className={cn(
          "space-y-2 rounded-lg border p-3 sm:p-3.5",
          theme.summary,
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-3 text-xs",
            theme.label,
          )}
        >
          <span>Consultation Fee</span>

          <span className={cn("shrink-0 font-medium", theme.value)}>
            {formattedFee}
          </span>
        </div>

        <div
          className={cn(
            "flex items-center justify-between gap-3 text-xs",
            theme.label,
          )}
        >
          <span>Platform Fee</span>

          <span className="shrink-0 font-medium text-emerald-500">Free</span>
        </div>

        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-t pt-2",
            isDark ? "border-slate-700/70" : "border-gray-200/70",
          )}
        >
          <span className={cn("inline-flex items-center gap-1.5 text-xs font-semibold", theme.heading)}>
            <Receipt size={14} className="shrink-0 text-primary" />
            Total Paid / Due
          </span>

          <span className={cn("text-base font-bold", theme.heading)}>
            {formattedFee}
          </span>
        </div>
      </div>

      <dl className="space-y-2.5 text-xs">
        <div className="xsxs:block xxs:flex min-w-0 items-center justify-between gap-3">
          <dt className={cn("shrink-0", theme.label)}>
            Payment Method
          </dt>

          <dd className={cn("inline-flex min-w-0 items-center gap-1.5 text-right font-medium", theme.value)}>
            <CreditCard size={12} className={cn("shrink-0", theme.muted)} />

            <span className="wrap-break-word">
              {appointment.paymentSource}
            </span>
          </dd>
        </div>

        {appointment.orderId && (
          <CopyableId
            label="Order ID"
            value={appointment.orderId}
            isDark={isDark}
          />
        )}

        {appointment.paymentId && (
          <CopyableId
            label="Payment ID"
            value={appointment.paymentId}
            isDark={isDark}
          />
        )}

        {appointment.createdAt && (
          <div
            className={cn(
              "flex flex-wrap items-center justify-between gap-2 border-t pt-2",
              theme.divider,
            )}
          >
            <dt className={cn("shrink-0", theme.label)}>
              Booked On
            </dt>

            <dd className={cn("text-right", theme.value)}>
              {formatDateTime(appointment.createdAt)}
            </dd>
          </div>
        )}
      </dl>

      {appointment.status === "CANCELLED" && (
        <div
          className={cn(
            "space-y-1.5 rounded-lg border p-3 text-xs",
            theme.cancellation,
          )}
        >
          <p className="flex items-center gap-1.5 font-semibold">
            <AlertCircle size={13} className="shrink-0" />
            Appointment Cancelled
          </p>

          {appointment.cancellationReason && (
            <p
              className={cn(
                "wrap-break-word leading-relaxed",
                theme.cancellationReason,
              )}
            >
              {appointment.cancellationReason}
            </p>
          )}

          {appointment.cancelledAt && (
            <p className={cn("text-[11px]", theme.cancellationDate)}>
              Cancelled on {formatDateTime(appointment.cancelledAt)}
            </p>
          )}
        </div>
      )}
    </section>
  );
};

export default AppointmentPaymentCard;