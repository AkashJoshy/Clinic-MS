import PatientPageHeader from "@/components/shared/page-header.shared";
import SearchBar from "@/components/shared/search-bar.shared";
import FilterTabs from "@/components/shared/filter-tabs.shared";
import Pagination from "@/components/shared/pagination.shared";
import AppointmentList from "@/components/shared/patient/my-appointments/appointment-list.shared";
import { usePatientAppointments } from "@/hooks/use-patient-appointments.hook";
import { CalendarDays } from "lucide-react";

const MyAppointmentsPage = () => {
  const {
    searchQuery,
    statusFilter,
    currentPage,
    totalPages,
    totalAppointments,
    paginatedAppointments,
    isLoading,
    hasActiveFilters,
    handleSearchChange,
    handleStatusChange,
    handleClearFilters,
    handlePageChange,
    APPOINTMENT_STATUS_FILTERS,
    setCurrentPage,
  } = usePatientAppointments();

  return (
    <div className="min-h-screen bg-gray-50/50  font-sans">
      <div className="space-y-9 bg-white p-6 border border-gray-200 shadow-sm">
        <PatientPageHeader
          icon={CalendarDays}
          title="My Appointments"
          description="View your bookings, token numbers, consultation mode, and payment status."
          isDark={false}
        />

        <SearchBar
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search by appointment number, doctor name, clinic, or reason"
          ariaLabel="Search appointments"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <FilterTabs
            options={APPOINTMENT_STATUS_FILTERS}
            value={statusFilter}
            onChange={handleStatusChange}
          />

          <p className="text-sm font-medium text-gray-700 shrink-0">
            <span className="font-semibold text-gray-900">
              {totalAppointments}
            </span>{" "}
            {totalAppointments === 1 ? "appointment" : "appointments"} found
          </p>
        </div>

        <AppointmentList
          appointments={paginatedAppointments}
          isLoading={isLoading}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          ariaLabel="Appointments pagination"
        />
      </div>
    </div>
  );
};

export default MyAppointmentsPage;
