import { CheckCircle2, Clock, Receipt, RotateCcw } from "lucide-react";
import type { BillsSummaryCardsProps, PatientPaymentsSummary } from "@/types/patient-payment.types";
import { formatCurrency } from "./payment-formatters";

const BillsSummaryCards = ({ summary, isLoading }: BillsSummaryCardsProps) => {
  const cards = [
    {
      title: "Total Paid Amount",
      value: formatCurrency(summary.totalPaidAmount),
      subtitle: `${summary.statusCounts.paid} paid ${
        summary.statusCounts.paid === 1 ? "bill" : "bills"
      }`,
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 border-emerald-200 text-emerald-600",
      accentText: "text-emerald-700",
    },
    {
      title: "Pending Amount",
      value: formatCurrency(summary.pendingAmount),
      subtitle: `${summary.statusCounts.unpaid} unpaid ${
        summary.statusCounts.unpaid === 1 ? "bill" : "bills"
      }`,
      icon: Clock,
      iconBg: "bg-amber-50 border-amber-200 text-amber-600",
      accentText: "text-amber-700",
    },
    {
      title: "Total Bills",
      value: String(summary.totalBills),
      subtitle: "All recorded payment bills",
      icon: Receipt,
      iconBg: "bg-primary/10 border-primary/20 text-primary",
      accentText: "text-gray-900",
    },
    {
      title: "Refunded Amount",
      value: formatCurrency(summary.totalRefundedAmount),
      subtitle: "Total refunded to date",
      icon: RotateCcw,
      iconBg: "bg-sky-50 border-sky-200 text-sky-600",
      accentText: "text-sky-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 sm:gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="flex items-start justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-xs transition-shadow hover:shadow-sm"
          >
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500">{card.title}</p>
              {isLoading ? (
                <div className="mt-2 h-7 w-28 animate-pulse rounded-md bg-gray-100" />
              ) : (
                <p
                  className={`mt-1.5 truncate text-xl font-bold tracking-tight sm:text-2xl ${card.accentText}`}
                >
                  {card.value}
                </p>
              )}
              <p className="mt-1 text-xs text-gray-400">{card.subtitle}</p>
            </div>

            <div
              className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${card.iconBg}`}
            >
              <Icon className="size-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BillsSummaryCards;
