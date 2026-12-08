import { useState } from "react";
import { Receipt } from "lucide-react";
import PatientPageHeader from "@/components/shared/page-header.shared";
import SearchBar from "@/components/shared/search-bar.shared";
import FilterTabs from "@/components/shared/filter-tabs.shared";
import Pagination from "@/components/shared/pagination.shared";
import BillsSummaryCards from "@/components/shared/patient/bills-payments/bills-summary-cards.shared";
import PaymentList from "@/components/shared/patient/bills-payments/payment-list.shared";
import PaymentDetailsModal from "@/components/shared/patient/bills-payments/payment-details-modal.shared";
import { usePatientPayments } from "@/hooks/use-patient-payments.hook";
import type { PatientPaymentItem } from "@/types/patient-payment.types";

const BillsPaymentsPage = () => {
  const [selectedPayment, setSelectedPayment] =
    useState<PatientPaymentItem | null>(null);

  const {
    searchQuery,
    statusFilter,
    currentPage,
    totalPages,
    totalCount,
    payments,
    summary,
    isLoading,
    isError,
    refetch,
    hasActiveFilters,
    handleSearchChange,
    handleStatusChange,
    handleClearFilters,
    handlePageChange,
    PAYMENT_STATUS_FILTERS,
  } = usePatientPayments();

  return (
    <main className="min-h-screen bg-gray-50/50 pb-2 font-sans ">
      <div className="mx-auto w-full max-w-7xl ">
        <div className="space-y-6 bg-white p-6 border border-gray-200 shadow-sm">
          <PatientPageHeader
            icon={Receipt}
            title="Bills & Payments"
            description="Track your paid bills, pending payments, refunds, and transaction receipts."
            isDark={false}
          />

          <BillsSummaryCards summary={summary} isLoading={isLoading} />

          <div className="w-full">
            <SearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search by transaction ID, order ID, reference, source, or purpose"
              ariaLabel="Search bills and payments"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="min-w-0 w-full sm:w-auto">
              <FilterTabs
                options={PAYMENT_STATUS_FILTERS}
                value={statusFilter}
                onChange={handleStatusChange}
              />
            </div>

            <p className="shrink-0 text-xs font-medium text-gray-500 sm:text-sm">
              <span className="font-semibold text-gray-900">{totalCount}</span>{" "}
              {totalCount === 1 ? "record" : "records"} found
            </p>
          </div>

          <section className="min-w-0">
            <PaymentList
              payments={payments}
              isLoading={isLoading}
              isError={isError}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleClearFilters}
              onRetry={() => refetch()}
              onSelectPayment={setSelectedPayment}
            />
          </section>


            <div className="flex justify-center border-t border-gray-100 pt-5 sm:pt-6">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                ariaLabel="Bills and payments pagination"
              />
            </div>

        </div>
      </div>

      <PaymentDetailsModal
        payment={selectedPayment}
        onClose={() => setSelectedPayment(null)}
      />
    </main>
  );
};

export default BillsPaymentsPage;
