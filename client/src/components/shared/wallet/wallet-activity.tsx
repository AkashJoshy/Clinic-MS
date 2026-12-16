import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Search,
  Wallet,
  ArrowUpDown,
  ReceiptText,
} from "lucide-react";
import type { WalletActivityProps } from "@/types/shared/wallet/wallet.types";
import {
  formatCurrency,
  formatDate,
  getStatusClass,
} from "@/helpers/wallet.helper";
import Pagination from "../pagination.shared";

const ITEMS_PER_PAGE = 10;

export default function WalletActivity({
  transactions = [],
  totalTransactions,
  currentPage: controlledPage,
  totalPages: controlledTotalPages,
  onPageChange,
  searchQuery,
  onSearchChange,
  isLoading = false,
  isDark = false,
}: WalletActivityProps) {
  const [localSearch, setLocalSearch] = useState("");
  const [localPage, setLocalPage] = useState(1);

  const isServerPaginated = Boolean(onPageChange);
  const search = searchQuery ?? localSearch;

  const theme = {
    surface: isDark ? "bg-[#0D1A27]" : "bg-white",
    text: isDark ? "text-slate-100" : "text-slate-900",
    muted: isDark ? "text-slate-400" : "text-slate-500",
    subtle: isDark ? "text-slate-500" : "text-slate-400",
    border: isDark ? "border-white/[0.08]" : "border-slate-200",
    divider: isDark ? "divide-white/[0.07]" : "divide-slate-100",
    header: isDark ? "bg-white/[0.025]" : "bg-slate-50/80",
    input: isDark
      ? "border-white/10 bg-white/[0.04] text-white placeholder:text-slate-500"
      : "border-slate-200 bg-slate-50 text-slate-700 placeholder:text-slate-400",
  };

  const filteredTransactions = useMemo(() => {
    if (isServerPaginated) return transactions;

    const query = search.trim().toLowerCase();
    if (!query) return transactions;

    return transactions.filter((txn) =>
      [
        txn.description,
        txn.referenceId,
        txn.paymentMethod,
        txn.source,
        txn.status,
        txn.type,
        txn.ownerType,
      ].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query),
      ),
    );
  }, [transactions, search, isServerPaginated]);

  const totalCount = isServerPaginated
    ? (totalTransactions ?? transactions.length)
    : filteredTransactions.length;

  const totalPages = isServerPaginated
    ? Math.max(1, controlledTotalPages ?? 1)
    : Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));

  const page = isServerPaginated
    ? Math.max(1, controlledPage ?? 1)
    : Math.min(localPage, totalPages);

  const paginatedTransactions = useMemo(() => {
    if (isServerPaginated) return transactions;

    const start = (page - 1) * ITEMS_PER_PAGE;
    return filteredTransactions.slice(start, start + ITEMS_PER_PAGE);
  }, [isServerPaginated, transactions, filteredTransactions, page]);

  const handleSearch = (value: string) => {
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setLocalSearch(value);
      setLocalPage(1);
    }
  };

  const handlePageSelect = (nextPage: number) => {
    if (onPageChange) {
      onPageChange(nextPage);
    } else {
      setLocalPage(nextPage);
    }
  };

  const startItem =
    paginatedTransactions.length > 0 ? (page - 1) * ITEMS_PER_PAGE + 1 : 0;

  const endItem = startItem
    ? Math.min(
        (page - 1) * ITEMS_PER_PAGE + paginatedTransactions.length,
        totalCount,
      )
    : 0;

  const hasTransactions = paginatedTransactions.length > 0;

  return (
    <section
      id="wallet-activity-section"
      className={`
        min-w-0 overflow-hidden rounded-2xl border
        ${theme.surface} ${theme.border}
      `}
    >
      {/* Header */}
      <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        <div className="flex items-center gap-3">
          <div
            className={`
              flex h-11 w-11 shrink-0 items-center justify-center
              rounded-xl
              ${isDark ? "bg-primary/15 text-primary" : "bg-primary/10 text-primary"}
            `}
          >
            <ReceiptText size={21} />
          </div>

          <div className="min-w-0">
            <h2
              className={`text-base font-bold tracking-tight sm:text-lg ${theme.text}`}
            >
              Transaction History
            </h2>
            <p className={`mt-0.5 text-xs ${theme.muted}`}>
              Review your wallet activity and payment records.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div
            className={`
              flex items-center gap-2 rounded-lg border px-3 py-2
              ${theme.border} ${theme.header}
            `}
          >
            <ArrowUpDown size={14} className={theme.subtle} />
            <span className={`text-xs font-medium ${theme.muted}`}>
              {totalCount} transactions
            </span>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={16}
              className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${theme.subtle}`}
            />
            <input
              type="search"
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search activity..."
              aria-label="Search wallet transactions"
              className={`
                w-full rounded-lg border py-2.5 pl-9 pr-3
                text-xs outline-none transition
                focus:border-primary focus:ring-2 focus:ring-primary/15
                ${theme.input}
              `}
            />
          </div>
        </div>
      </div>

      {/* Desktop column headings */}
      <div
        className={`
          hidden grid-cols-[minmax(0,1.7fr)_minmax(130px,1fr)_110px_130px]
          items-center gap-4 border-y px-6 py-3
          text-[10px] font-bold uppercase tracking-wider
          md:grid ${theme.header} ${theme.border} ${theme.subtle}
        `}
      >
        <span>Transaction</span>
        <span>Date & Reference</span>
        <span>Status</span>
        <span className="text-right">Amount</span>
      </div>

      {/* Transactions */}
      <div className={`divide-y ${theme.divider}`}>
        {paginatedTransactions.map((txn) => {
          const credit = txn.type === "CREDIT";
          const date = txn.createdAt
            ? formatDate(txn.createdAt.toString())
            : "Date unavailable";

          return (
            <article
              key={txn.id}
              className={`
                grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-3
                px-4 py-4 transition-colors
                hover:${isDark ? "bg-white/[0.025]" : "bg-slate-50/70"}
                sm:px-5 md:grid-cols-[minmax(0,1.7fr)_minmax(130px,1fr)_110px_130px]
                md:items-center md:gap-4 md:px-6
              `}
            >
              {/* Transaction details */}
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`
                    flex h-10 w-10 shrink-0 items-center justify-center
                    rounded-xl
                    ${
                      credit
                        ? isDark
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-emerald-50 text-emerald-600"
                        : isDark
                          ? "bg-rose-500/10 text-rose-400"
                          : "bg-rose-50 text-rose-600"
                    }
                  `}
                >
                  {credit ? (
                    <ArrowDownLeft size={19} />
                  ) : (
                    <ArrowUpRight size={19} />
                  )}
                </div>

                <div className="min-w-0">
                  <p
                    className={`break-words text-sm font-semibold ${theme.text}`}
                  >
                    {txn.description || txn.source || "Wallet transaction"}
                  </p>
                  <p className={`mt-1 truncate text-xs ${theme.muted}`}>
                    {txn.paymentMethod || "Payment method unavailable"}
                  </p>
                </div>
              </div>

              {/* Date and reference */}
              <div className="col-start-1 min-w-0 pl-[52px] md:col-auto md:pl-0">
                <p className={`text-xs font-medium ${theme.text}`}>{date}</p>
                <p className={`mt-1 truncate text-[11px] ${theme.subtle}`}>
                  {txn.referenceId
                    ? `Ref: ${txn.referenceId}`
                    : "No reference ID"}
                </p>
              </div>

              {/* Status */}
              <div className="col-start-2 row-start-1 flex items-center justify-end md:col-auto md:row-auto md:justify-start">
                <span
                  className={`
                    inline-flex max-w-full rounded-md px-2.5 py-1
                    text-[10px] font-bold uppercase tracking-wide
                    ${getStatusClass(txn.status || "")}
                  `}
                >
                  {txn.status || "UNKNOWN"}
                </span>
              </div>

              {/* Amount */}
              <div
                className={`
                  col-span-2 flex items-center justify-between
                  border-t pt-3 md:col-auto md:justify-end
                  md:border-0 md:pt-0
                  ${theme.border}
                `}
              >
                <span className={`text-xs md:hidden ${theme.muted}`}>
                  Transaction amount
                </span>

                <p
                  className={`
                    whitespace-nowrap text-sm font-bold tabular-nums
                    ${
                      credit
                        ? isDark
                          ? "text-emerald-400"
                          : "text-emerald-600"
                        : isDark
                          ? "text-rose-400"
                          : "text-rose-600"
                    }
                  `}
                >
                  {credit ? "+" : "−"}
                  {formatCurrency(txn.amount, txn.currency)}
                </p>
              </div>
            </article>
          );
        })}

        {/* Empty state */}
        {!hasTransactions && (
          <div className="flex flex-col items-center px-4 py-14 text-center sm:py-16">
            <div
              className={`
                flex h-14 w-14 items-center justify-center rounded-2xl
                ${theme.header}
              `}
            >
              <Wallet size={25} className={theme.subtle} />
            </div>

            <h3 className={`mt-4 text-sm font-bold ${theme.text}`}>
              {search.trim()
                ? "No matching transactions"
                : "No wallet activity yet"}
            </h3>

            <p className={`mt-1 max-w-xs text-xs leading-5 ${theme.muted}`}>
              {search.trim()
                ? "We couldn't find any transactions matching your search. Try a different keyword."
                : "Your wallet transactions will appear here once you make or receive a payment."}
            </p>

            {search.trim() && (
              <button
                type="button"
                onClick={() => handleSearch("")}
                className="mt-4 rounded-lg bg-primary/10 px-4 py-2 text-xs font-semibold text-primary transition hover:bg-primary/15"
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        className={`
          flex flex-col gap-3 border-t px-4 py-4
          sm:flex-row sm:items-center sm:justify-between sm:px-6
          ${theme.border}
        `}
      >
        <p className={`text-xs ${theme.muted}`}>
          {isLoading
            ? "Loading transactions..."
            : `Showing ${startItem}–${endItem} of ${totalCount} transactions`}
        </p>

        {totalPages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageSelect}
            isDark={isDark}
            ariaLabel="Wallet transactions pagination"
            className="mt-0"
          />
        )}
      </div>
    </section>
  );
}
