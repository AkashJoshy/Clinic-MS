import { AlertCircle, ReceiptText, RefreshCw } from "lucide-react";
import type { PaymentListProps } from "@/types/patient/payment/patient-payment.types";
import PaymentListItem from "./payment-list-item.shared";

const PaymentList = ({
  payments,
  isLoading,
  isError,
  hasActiveFilters,
  onClearFilters,
  onRetry,
  onSelectPayment,
}: PaymentListProps) => {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3.5">
              <div className="size-11 shrink-0 animate-pulse rounded-xl bg-gray-100" />
              <div className="space-y-2">
                <div className="h-4 w-48 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-64 animate-pulse rounded bg-gray-100" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-6 w-20 animate-pulse rounded bg-gray-100" />
              <div className="h-8 w-20 animate-pulse rounded-lg bg-gray-100" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-rose-200 bg-rose-50/50 px-4 py-12 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-rose-100 text-rose-600">
          <AlertCircle className="size-6" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-gray-900 sm:text-base">
          Failed to load bills & payments
        </h3>
        <p className="mt-1 max-w-md text-xs text-gray-500 sm:text-sm">
          We couldn&apos;t fetch your payment records right now. Please try
          again.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white shadow-xs transition-opacity hover:opacity-90"
        >
          <RefreshCw className="size-3.5" />
          Retry
        </button>
      </div>
    );
  }

  if (payments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50/60 px-4 py-12 text-center">
        <div className="flex size-12 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400">
          <ReceiptText className="size-6" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-gray-900 sm:text-base">
          {hasActiveFilters
            ? "No matching bills or payments"
            : "No bills or payments yet"}
        </h3>
        <p className="mt-1 max-w-md text-xs text-gray-500 sm:text-sm">
          {hasActiveFilters
            ? "Try adjusting your search query or switching tabs to view other payment records."
            : "Your appointment payments, wallet top-ups, and billing receipts will appear here."}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-4 cursor-pointer rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {payments.map((payment) => (
        <PaymentListItem
          key={payment.id ?? `${payment.referenceId}-${payment.createdAt}`}
          payment={payment}
          onSelect={onSelectPayment}
        />
      ))}
    </div>
  );
};

export default PaymentList;
