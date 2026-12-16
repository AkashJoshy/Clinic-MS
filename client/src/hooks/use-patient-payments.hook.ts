import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPatientPayments } from "@/services/patient";
import type {
  PatientPaymentFilterStatus,
  PatientPaymentsResponse,
} from "@/types/patient/payment/patient-payment.types";
import type {
  BaseApiResponse,
  FilterTabOption,
} from "@/types/shared/common/common.types";
import type { GetPatientPaymentsQueryParams } from "@/types/patient/payment/patient-payment.requests";

const ITEMS_PER_PAGE = 6;
const SEARCH_DEBOUNCE_MS = 400;

export function usePatientPayments() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<PatientPaymentFilterStatus>("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const queryParams = useMemo<GetPatientPaymentsQueryParams>(
    () => ({
      search: debouncedSearch || undefined,
      status: statusFilter,
      page: currentPage,
      limit: ITEMS_PER_PAGE,
    }),
    [debouncedSearch, statusFilter, currentPage],
  );

  const {
    data: response,
    isLoading,
    isError,
    refetch,
  } = useQuery<BaseApiResponse<PatientPaymentsResponse>>({
    queryKey: ["patient-payments", queryParams],
    queryFn: () => fetchPatientPayments(queryParams),
    placeholderData: (previousData) => previousData,
  });

  function handleSearchChange(value: string) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function handleStatusChange(status: PatientPaymentFilterStatus) {
    setStatusFilter(status);
    setCurrentPage(1);
  }

  function handleClearFilters() {
    setSearchQuery("");
    setDebouncedSearch("");
    setStatusFilter("ALL");
    setCurrentPage(1);
  }

  function handlePageChange(page: number) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const summary = response?.data?.summary ?? {
    totalPaidAmount: 0,
    pendingAmount: 0,
    totalRefundedAmount: 0,
    totalBills: 0,
    statusCounts: {
      all: 0,
      paid: 0,
      unpaid: 0,
    },
  };

  const PAYMENT_STATUS_FILTERS: FilterTabOption<PatientPaymentFilterStatus>[] =
    [
      {
        label: "All",
        value: "ALL",
        count: summary.statusCounts.all,
      },
      {
        label: "Paid",
        value: "PAID",
        count: summary.statusCounts.paid,
      },
      {
        label: "Unpaid",
        value: "UNPAID",
        count: summary.statusCounts.unpaid,
      },
    ];

  const hasActiveFilters = statusFilter !== "ALL" || searchQuery.trim() !== "";

  return {
    searchQuery,
    statusFilter,
    currentPage,
    totalPages: response?.data?.totalPages ?? 0,
    totalCount: response?.data?.total ?? 0,
    payments: response?.data?.data ?? [],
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
  };
}
