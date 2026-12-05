import { useState } from "react";
import { AlertCircle, Check, Copy, CreditCard, Receipt } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  formatCurrency,
  formatDateTime,
  PAYMENT_STATUS_MAP,
} from "./appointment-details.utils";
import type { AppointmentCardProps } from "@/types/patient-appointment.types";

function CopyableId({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard errors.
    }
  };

  return (
    <div className="flex min-w-0 items-center justify-between gap-3">
      <dt className="shrink-0 text-gray-500">{label}</dt>

      <dd className="flex min-w-0 items-center gap-1.5">
        <span
          title={value}
          className="max-w-37.5 truncate font-mono text-[11px] text-gray-700 sm:max-w-50 lg:max-w-60"
        >
          {value}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${label}`}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
        >
          {copied ? (
            <Check size={13} className="text-emerald-600" />
          ) : (
            <Copy size={13} />
          )}
        </button>
      </dd>
    </div>
  );
}

const AppointmentPaymentCard = ({ appointment }: AppointmentCardProps) => {
  const paymentStyle =
    PAYMENT_STATUS_MAP[appointment.paymentStatus] ?? PAYMENT_STATUS_MAP.PENDING;

  const formattedFee = formatCurrency(
    appointment.consultationFee,
    appointment.currency,
  );

  return (
    <section className="w-full min-w-0 space-y-4 rounded-xl border border-gray-200/80 bg-white p-4 shadow-xs sm:p-5 lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
        <h2 className="text-sm font-semibold text-gray-900">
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

      <div className="space-y-2 rounded-lg border border-gray-100 bg-gray-50/80 p-3 sm:p-3.5">
        <div className="flex items-center justify-between gap-3 text-xs text-gray-600">
          <span>Consultation Fee</span>

          <span className="shrink-0 font-medium text-gray-800">
            {formattedFee}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 text-xs text-gray-600">
          <span>Platform Fee</span>

          <span className="shrink-0 font-medium text-emerald-600">Free</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200/70 pt-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-900">
            <Receipt size={14} className="shrink-0 text-primary" />
            Total Paid / Due
          </span>

          <span className="text-base font-bold text-gray-900">
            {formattedFee}
          </span>
        </div>
      </div>

      <dl className="space-y-2.5 text-xs">
        <div className="xsxs:block xxs:flex min-w-0 items-center justify-between gap-3">
          <dt className="shrink-0 text-gray-500">Payment Method</dt>

          <dd className="inline-flex min-w-0 items-center gap-1.5 text-right font-medium text-gray-800">
            <CreditCard size={12} className="shrink-0 text-gray-400" />

            <span className="wrap-break-word">{appointment.paymentSource}</span>
          </dd>
        </div>

        {appointment.orderId && (
          <CopyableId label="Order ID" value={appointment.orderId} />
        )}

        {appointment.paymentId && (
          <CopyableId label="Payment ID" value={appointment.paymentId} />
        )}

        {appointment.createdAt && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-2">
            <dt className="shrink-0 text-gray-500">Booked On</dt>

            <dd className="text-right text-gray-700">
              {formatDateTime(appointment.createdAt)}
            </dd>
          </div>
        )}
      </dl>

      {appointment.status === "CANCELLED" && (
        <div className="space-y-1.5 rounded-lg border border-rose-200/70 bg-rose-50/80 p-3 text-xs text-rose-700">
          <p className="flex items-center gap-1.5 font-semibold">
            <AlertCircle size={13} className="shrink-0" />
            Appointment Cancelled
          </p>

          {appointment.cancellationReason && (
            <p className="wrap-break-word leading-relaxed text-rose-600">
              {appointment.cancellationReason}
            </p>
          )}

          {appointment.cancelledAt && (
            <p className="text-[11px] text-rose-500">
              Cancelled on {formatDateTime(appointment.cancelledAt)}
            </p>
          )}
        </div>
      )}
    </section>
  );
};

export default AppointmentPaymentCard;
