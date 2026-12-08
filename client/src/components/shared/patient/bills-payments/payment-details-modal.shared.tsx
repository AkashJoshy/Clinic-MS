import { X, Receipt, Copy, Check } from "lucide-react";
import { useState } from "react";
import type { PaymentDetailsModalProps } from "@/types/patient-payment.types";
import PaymentStatusBadge from "./payment-status-badge.shared";
import {
  formatCurrency,
  formatPaymentDate,
  getPurposeLabel,
  getSourceLabel,
} from "./payment-formatters";

const PaymentDetailsModal = ({
  payment,
  onClose,
}: PaymentDetailsModalProps) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!payment) return null;

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const rows: Array<{
    label: string;
    value: string;
    mono?: boolean;
    copyable?: boolean;
  }> = [
    {
      label: "Purpose",
      value: getPurposeLabel(payment.purpose),
    },
    {
      label: "Payment Source",
      value: getSourceLabel(payment.source),
    },
    {
      label: "Reference ID",
      value: payment.referenceId,
      mono: true,
      copyable: true,
    },
    ...(payment.orderId
      ? [
          {
            label: "Order ID",
            value: payment.orderId,
            mono: true,
            copyable: true,
          },
        ]
      : []),
    ...(payment.transactionId
      ? [
          {
            label: "Transaction ID",
            value: payment.transactionId,
            mono: true,
            copyable: true,
          },
        ]
      : []),
    {
      label: "Created At",
      value: formatPaymentDate(payment.createdAt),
    },
    ...(payment.paidAt
      ? [
          {
            label: "Paid At",
            value: formatPaymentDate(payment.paidAt),
          },
        ]
      : []),
    ...(payment.failedAt
      ? [
          {
            label: "Failed At",
            value: formatPaymentDate(payment.failedAt),
          },
        ]
      : []),
    ...(payment.refundedAt
      ? [
          {
            label: "Refunded At",
            value: formatPaymentDate(payment.refundedAt),
          },
        ]
      : []),
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-details-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
              <Receipt className="size-4" />
            </div>
            <div>
              <h2
                id="payment-details-title"
                className="text-sm font-semibold text-gray-900 sm:text-base"
              >
                Payment Receipt Details
              </h2>
              <p className="text-xs text-gray-500">
                {payment.referenceLabel || getPurposeLabel(payment.purpose)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Amount & Status Banner */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/70 px-5 py-4">
          <div>
            <p className="text-xs font-medium text-gray-500">Total Amount</p>
            <p className="mt-0.5 text-2xl font-bold tracking-tight text-gray-900">
              {formatCurrency(payment.amount, payment.currency)}
            </p>
            {payment.refundedAmount > 0 && (
              <p className="mt-0.5 text-xs font-medium text-sky-600">
                Refunded:{" "}
                {formatCurrency(payment.refundedAmount, payment.currency)}
              </p>
            )}
          </div>
          <PaymentStatusBadge status={payment.status} />
        </div>

        {/* Details List */}
        <div className="divide-y divide-gray-100 px-5 py-2">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 py-3 text-xs sm:text-sm"
            >
              <span className="shrink-0 text-gray-500">{row.label}</span>
              <div className="flex min-w-0 items-center gap-1.5">
                <span
                  className={`truncate font-medium text-gray-900 ${
                    row.mono ? "font-mono text-xs" : ""
                  }`}
                >
                  {row.value}
                </span>
                {row.copyable && (
                  <button
                    type="button"
                    onClick={() => handleCopy(row.label, row.value)}
                    aria-label={`Copy ${row.label}`}
                    className="cursor-pointer rounded p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                  >
                    {copiedKey === row.label ? (
                      <Check className="size-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="size-3.5" />
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-gray-100 bg-gray-50/50 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentDetailsModal;
