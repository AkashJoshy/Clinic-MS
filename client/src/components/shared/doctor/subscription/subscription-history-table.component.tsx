import React from "react";
import { History, Search, SearchX, RotateCcw } from "lucide-react";
import { SubscriptionHistoryRow } from "./subscription-history-row.component";
import Pagination from "@/components/shared/pagination.shared";
import type {
  HistoryItemStatus,
  SubscriptionHistoryTableProps,
} from "@/types/doctor/subscription/doctor-subscription.types";

export const SubscriptionHistoryTable: React.FC<
  SubscriptionHistoryTableProps
> = ({
  history,
  totalCount,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onResetFilters,
  onViewInvoice,
  onDownloadInvoice,
  isDark,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  isLoading = false,
}) => {
  const statusOptions: Array<{
    label: string;
    value: "ALL" | HistoryItemStatus;
  }> = [
    { label: "All", value: "ALL" },
    { label: "Paid", value: "PAID" },
    { label: "Pending", value: "PENDING" },
    { label: "Refunded", value: "REFUNDED" },
  ];

  const headingClass = isDark ? "text-white" : "text-slate-900";
  const descriptionClass = isDark ? "text-[#8493a8]" : "text-slate-500";

  const containerClass = isDark
    ? "border-white/[0.08] bg-[#080f18]"
    : "border-slate-200 bg-white";

  const dividerClass = isDark ? "border-white/[0.07]" : "border-slate-200";

  const inputClass = isDark
    ? "border-white/[0.08] bg-[#0d1723] text-white placeholder:text-slate-500 hover:border-white/15"
    : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 hover:border-slate-300";

  const filterContainerClass = isDark
    ? "border-white/[0.07] bg-[#0d1723]"
    : "border-slate-200 bg-slate-100";

  const inactiveFilterClass = isDark
    ? "text-slate-400 hover:bg-white/[0.05] hover:text-white"
    : "text-slate-500 hover:bg-white hover:text-slate-900";

  const resetButtonClass = isDark
    ? "border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
    : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100";

  const totalRecords = totalCount ?? 0;

  return (
    <section
      className={`overflow-hidden rounded-2xl border shadow-sm ${containerClass}`}
    >
      {/* Header and toolbar */}
      <div
        className={`flex flex-col gap-4 border-b p-4 sm:p-5 xl:flex-row xl:items-center xl:justify-between ${dividerClass}`}
      >
        {/* Heading */}
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <History size={19} />
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                className={`text-sm font-bold tracking-tight sm:text-base ${headingClass}`}
              >
                Subscription History
              </h2>

              <span
                className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${
                  isDark
                    ? "border-white/[0.08] bg-white/[0.04] text-slate-400"
                    : "border-slate-200 bg-slate-100 text-slate-600"
                }`}
              >
                {totalRecords} Records
              </span>
            </div>

            <p className={`text-[11px] sm:text-xs ${descriptionClass}`}>
              View your subscription purchases, upgrades and payment activity.
            </p>
          </div>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative min-w-0 sm:w-60">
            <Search
              size={14}
              className={`absolute left-3 top-1/2 -translate-y-1/2 ${descriptionClass}`}
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search plan or transaction..."
              className={`w-full rounded-xl border py-2.5 pr-3 pl-9 text-xs outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10 ${inputClass}`}
            />
          </div>

          {/* Status filters */}
          <div
            className={`flex items-center gap-1 overflow-x-auto rounded-xl border p-1 ${filterContainerClass}`}
          >
            {statusOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onStatusFilterChange(option.value)}
                aria-pressed={statusFilter === option.value}
                className={`shrink-0 rounded-lg px-3 py-2 text-[11px] font-semibold transition-all ${
                  statusFilter === option.value
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : inactiveFilterClass
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loading state */}
      {isLoading && history.length === 0 ? (
        <div className="space-y-4 p-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex animate-pulse items-center gap-4 py-2"
            >
              <div
                className={`h-10 w-10 rounded-xl ${
                  isDark ? "bg-white/[0.05]" : "bg-slate-100"
                }`}
              />

              <div className="flex-1 space-y-2">
                <div
                  className={`h-3 w-32 rounded ${
                    isDark ? "bg-white/[0.05]" : "bg-slate-100"
                  }`}
                />

                <div
                  className={`h-2.5 w-48 rounded ${
                    isDark ? "bg-white/[0.05]" : "bg-slate-100"
                  }`}
                />
              </div>

              <div
                className={`h-5 w-20 rounded ${
                  isDark ? "bg-white/[0.05]" : "bg-slate-100"
                }`}
              />
            </div>
          ))}
        </div>
      ) : history.length === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
          <div
            className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border ${
              isDark
                ? "border-white/[0.08] bg-white/[0.03] text-slate-400"
                : "border-slate-200 bg-slate-50 text-slate-400"
            }`}
          >
            <SearchX size={23} />
          </div>

          <h3 className={`text-sm font-bold ${headingClass}`}>
            No subscription activity found
          </h3>

          <p
            className={`mt-1 max-w-xs text-xs leading-relaxed ${descriptionClass}`}
          >
            No records match your current search or selected filter.
          </p>

          <button
            type="button"
            onClick={onResetFilters}
            className={`mt-4 inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${resetButtonClass}`}
          >
            <RotateCcw size={13} />
            Reset filters
          </button>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left">
              <thead>
                <tr
                  className={`border-b text-[10px] font-bold tracking-wider uppercase ${dividerClass} ${descriptionClass}`}
                >
                  <th className="px-5 py-3.5">Subscription</th>
                  <th className="px-4 py-3.5">Activity date</th>
                  <th className="px-4 py-3.5">Amount</th>
                  <th className="px-4 py-3.5">Payment method</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className={`divide-y ${dividerClass}`}>
                {history.map((item) => (
                  <SubscriptionHistoryRow
                    key={item.id}
                    item={item}
                    onViewInvoice={onViewInvoice}
                    onDownloadInvoice={onDownloadInvoice}
                    isDark={isDark}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile layout */}
          <div className="space-y-2.5 p-3 md:hidden">
            {history.map((item) => (
              <SubscriptionHistoryRow
                key={item.id}
                item={item}
                onViewInvoice={onViewInvoice}
                onDownloadInvoice={onDownloadInvoice}
                isDark={isDark}
              />
            ))}
          </div>

          {/* Footer */}
          <div
            className={`flex flex-col gap-2 border-t px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5 ${dividerClass}`}
          >
            <p className={`text-[11px] ${descriptionClass}`}>
              Showing{" "}
              <span className={`font-semibold ${headingClass}`}>
                {history.length}
              </span>{" "}
              of{" "}
              <span className={`font-semibold ${headingClass}`}>
                {totalRecords}
              </span>{" "}
              records
            </p>

            <p className={`text-[10px] ${descriptionClass}`}>
              Sorted by most recent activity
            </p>
          </div>

          {onPageChange && totalPages > 1 && (
            <div className={`border-t px-4 py-3.5 sm:px-5 ${dividerClass}`}>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={onPageChange}
                isDark={isDark}
                ariaLabel="Subscription history pagination"
              />
            </div>
          )}
        </>
      )}
    </section>
  );
};
