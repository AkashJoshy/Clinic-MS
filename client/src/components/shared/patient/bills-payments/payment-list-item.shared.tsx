import {
  CalendarCheck,
  CreditCard,
  Eye,
  ExternalLink,
  Wallet,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { PatientPaymentItem, PaymentListItemProps } from "@/types/patient-payment.types";
import PaymentStatusBadge from "./payment-status-badge.shared";
import {
  formatCurrency,
  formatPaymentDate,
  getPurposeLabel,
  getSourceLabel,
} from "./payment-formatters";

const OBJECT_ID_REGEX = /^[a-f\d]{24}$/i;

const PaymentListItem = ({ payment, onSelect }: PaymentListItemProps) => {
  const isAppointmentLinkable =
    payment.purpose === "APPOINTMENT" &&
    OBJECT_ID_REGEX.test(payment.referenceId);

  const PurposeIcon =
    payment.purpose === "APPOINTMENT"
      ? CalendarCheck
      : payment.purpose === "WALLET_TOPUP"
        ? Wallet
        : Sparkles;

  const SourceIcon = payment.source === "WALLET" ? Wallet : CreditCard;

  const primaryTimestamp =
    payment.paidAt ??
    payment.refundedAt ??
    payment.failedAt ??
    payment.createdAt;

  const timestampLabel = payment.paidAt
    ? "Paid on"
    : payment.refundedAt
      ? "Refunded on"
      : payment.failedAt
        ? "Failed on"
        : "Created on";

  return (
    <article className="group rounded-xl border border-gray-200 bg-white p-4 transition-all duration-150 hover:border-gray-300 hover:shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Purpose icon + title + metadata */}
        <div className="flex min-w-0 items-start gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <PurposeIcon className="size-5" />
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-sm font-semibold text-gray-900 sm:text-base">
                {payment.referenceLabel || getPurposeLabel(payment.purpose)}
              </h3>
              <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600">
                {getPurposeLabel(payment.purpose)}
              </span>
              <PaymentStatusBadge status={payment.status} />
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <SourceIcon className="size-3.5 text-gray-400" />
                {getSourceLabel(payment.source)}
              </span>

              <span>
                {timestampLabel}{" "}
                <span className="font-medium text-gray-700">
                  {formatPaymentDate(primaryTimestamp)}
                </span>
              </span>

              {payment.transactionId && (
                <span className="truncate font-mono text-[11px] text-gray-500">
                  TXN: {payment.transactionId}
                </span>
              )}

              {!payment.transactionId && payment.orderId && (
                <span className="truncate font-mono text-[11px] text-gray-500">
                  Order: {payment.orderId}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Amount + actions */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-gray-100 pt-3 sm:flex-col sm:items-end sm:justify-center sm:border-t-0 sm:pt-0">
          <div className="text-left sm:text-right">
            <p className="text-base font-bold tracking-tight text-gray-900 sm:text-lg">
              {formatCurrency(payment.amount, payment.currency)}
            </p>
            {payment.refundedAmount > 0 && (
              <p className="text-[11px] font-medium text-sky-600">
                Refunded:{" "}
                {formatCurrency(payment.refundedAmount, payment.currency)}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isAppointmentLinkable && (
              <Link
                to={`/patient/appointments/${payment.referenceId}`}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50"
              >
                <span>Appointment</span>
                <ExternalLink className="size-3" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => onSelect(payment)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-white"
            >
              <Eye className="size-3.5" />
              <span>Details</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PaymentListItem;
