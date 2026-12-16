import { useState, useMemo, useEffect } from "react";
import { fetchPatientAppointments } from "@/services/patient";
import { useQuery } from "@tanstack/react-query";
import type {
  PatientAppointmentFilterStatus,
  PatientAppointmentsResponse,
} from "@/types/patient/appointment/patient-appointment.types";
import type {
  BaseApiResponse,
  FilterTabOption,
} from "@/types/shared/common/common.types";
import type { GetPatientAppointmentsQueryParams } from "@/types/patient/appointment/patient-appointment.requests";

const ITEMS_PER_PAGE = 3;
const SEARCH_DEBOUNCE_MS = 400;

export function usePatientAppointments() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<PatientAppointmentFilterStatus>("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const queryParams = useMemo<GetPatientAppointmentsQueryParams>(() => {
    return {
      search: debouncedSearch || undefined,
      status: statusFilter,
      page: currentPage,
      limit: ITEMS_PER_PAGE,
    };
  }, [debouncedSearch, statusFilter, currentPage]);

  const {
    data: appointmentData,
    isLoading,
    isError,
    error,
  } = useQuery<BaseApiResponse<PatientAppointmentsResponse>>({
    queryKey: ["patients-appointments", queryParams],
    queryFn: () => fetchPatientAppointments(queryParams),
    placeholderData: (previousData) => previousData,
  });

  function handleSearchChange(q: string) {
    setSearchQuery(q);
    setCurrentPage(1);
  }

  function handleStatusChange(status: PatientAppointmentFilterStatus) {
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

  const hasActiveFilters = statusFilter !== "ALL" || searchQuery.trim() !== "";

  const APPOINTMENT_STATUS_FILTERS: FilterTabOption<PatientAppointmentFilterStatus>[] =
    [
      {
        label: "All",
        value: "ALL",
        count: appointmentData?.data?.statusCounts?.all ?? 0,
      },
      {
        label: "Pending",
        value: "PENDING",
        count: appointmentData?.data?.statusCounts?.pending ?? 0,
      },
      {
        label: "Expired",
        value: "EXPIRED",
        count: appointmentData?.data?.statusCounts?.expired ?? 0,
      },
      {
        label: "Cancelled",
        value: "CANCELLED",
        count: appointmentData?.data?.statusCounts?.cancelled ?? 0,
      },
    ];

  return {
    searchQuery,
    statusFilter,
    currentPage,
    totalPages: appointmentData?.data?.totalPages ?? 0,
    totalAppointments: appointmentData?.data?.total ?? 0,
    paginatedAppointments: appointmentData?.data?.data ?? [],
    isLoading,
    hasActiveFilters,
    handleSearchChange,
    handleStatusChange,
    handleClearFilters,
    handlePageChange,
    setCurrentPage,
    APPOINTMENT_STATUS_FILTERS,
  };
}
