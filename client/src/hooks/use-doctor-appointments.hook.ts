import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import type {
  BaseApiResponse,
  FilterTabOption,
} from "@/types/shared/common/common.types";
import type {
  DoctorAppointmentFilterStatus,
  DoctorAppointmentsResponse,
} from "@/types/doctor/appointment/appointment.types";
import type { GetDoctorAppointmentsQueryParams } from "@/types/doctor/appointment/appointment.requests";
import { fetchDoctorAppointments } from "@/services/doctor";

const ITEMS_PER_PAGE = 6;
const SEARCH_DEBOUNCE_MS = 400;

export function useDoctorAppointments() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<DoctorAppointmentFilterStatus>("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const queryParams = useMemo<GetDoctorAppointmentsQueryParams>(() => {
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
    refetch,
  } = useQuery<BaseApiResponse<DoctorAppointmentsResponse>>({
    queryKey: ["doctor-appointments", queryParams],
    queryFn: () => fetchDoctorAppointments(queryParams),
    placeholderData: (previousData) => previousData,
  });

  function handleSearchChange(query: string) {
    setSearchQuery(query);
    setCurrentPage(1);
  }

  function handleStatusChange(status: DoctorAppointmentFilterStatus) {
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
  const counts = appointmentData?.data?.statusCounts;

  const APPOINTMENT_STATUS_FILTERS: FilterTabOption<DoctorAppointmentFilterStatus>[] =
    [
      { label: "All", value: "ALL", count: counts?.all ?? 0 },
      { label: "Confirmed", value: "CONFIRMED", count: counts?.confirmed ?? 0 },
      { label: "Pending", value: "PENDING", count: counts?.pending ?? 0 },
      { label: "Completed", value: "COMPLETED", count: counts?.completed ?? 0 },
      { label: "Cancelled", value: "CANCELLED", count: counts?.cancelled ?? 0 },
      { label: "Expired", value: "EXPIRED", count: counts?.expired ?? 0 },
    ];

  return {
    searchQuery,
    statusFilter,
    currentPage,
    totalPages: appointmentData?.data?.totalPages ?? 1,
    totalAppointments: appointmentData?.data?.total ?? 0,
    appointments: appointmentData?.data?.data ?? [],
    isLoading,
    isError,
    hasActiveFilters,
    handleSearchChange,
    handleStatusChange,
    handleClearFilters,
    handlePageChange,
    refetch,
    APPOINTMENT_STATUS_FILTERS,
  };
}
