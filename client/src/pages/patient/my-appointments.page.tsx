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
  } = usePatientAppointments();

  return (
    <main className="min-h-screen bg-gray-50/50 font-sans pb-8 sm:pb-12">
      <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-5 sm:py-6 lg:px-8">
        <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:space-y-7 sm:rounded-2xl sm:p-5 lg:space-y-8 lg:p-6">

          <PatientPageHeader
            icon={CalendarDays}
            title="My Appointments"
            description="View your bookings, token numbers, consultation mode, and payment status."
            isDark={false}
          />

          <div className="w-full">
            <SearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search by appointment number, doctor name, clinic, or reason"
              ariaLabel="Search appointments"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="min-w-0 w-full sm:w-auto">
              <FilterTabs
                options={APPOINTMENT_STATUS_FILTERS}
                value={statusFilter}
                onChange={handleStatusChange}
              />
            </div>

            <p className="shrink-0 text-xs font-medium text-gray-500 sm:text-sm">
              <span className="font-semibold text-gray-900">
                {totalAppointments}
              </span>{" "}
              {totalAppointments === 1 ? "appointment" : "appointments"} found
            </p>
          </div>

          <section className="min-w-0">
            <AppointmentList
              appointments={paginatedAppointments}
              isLoading={isLoading}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleClearFilters}
            />
          </section>

          {totalPages > 1 && (
            <div className="flex justify-center border-t border-gray-100 pt-5 sm:pt-6">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                ariaLabel="Appointments pagination"
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default MyAppointmentsPage;
