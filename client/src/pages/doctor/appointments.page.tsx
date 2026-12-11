import { CalendarDays } from "lucide-react";
import PageHeader from "@/components/shared/page-header.shared";
import SearchBar from "@/components/shared/search-bar.shared";
import FilterTabs from "@/components/shared/filter-tabs.shared";
import Pagination from "@/components/shared/pagination.shared";
import DoctorAppointmentList from "@/components/shared/doctor/appointments/doctor-appointment-list.shared";
import { useDoctorAppointments } from "@/hooks/use-doctor-appointments.hook";
import { useAuthStore } from "@/store";
import { cn } from "@/lib/utils";

const DoctorAppointmentsPage = () => {
  const doctor = useAuthStore((state) => state.users.doctor);
  const isDark = doctor?.theme === "DARK";

  const {
    searchQuery,
    statusFilter,
    currentPage,
    totalPages,
    totalAppointments,
    appointments,
    isLoading,
    isError,
    hasActiveFilters,
    handleSearchChange,
    handleStatusChange,
    handleClearFilters,
    handlePageChange,
    refetch,
    APPOINTMENT_STATUS_FILTERS,
  } = useDoctorAppointments();

  console.log(`Appointments: `)
  console.log(appointments)

  return (
    <div
      className={cn(
        "relative min-h-full space-y-6 border p-4 shadow-2xs sm:p-6 lg:p-8",
        isDark
          ? "border-white/10 bg-white/[0.02]"
          : "border-slate-200 bg-slate-50",
      )}
    >
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <PageHeader
          icon={CalendarDays}
          title="Appointments"
          description="Manage patient bookings, token numbers, consultation modes, and payment status."
          isDark={isDark}
        />

        <div className="w-full">
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search by appointment number, patient name, clinic, or reason"
            ariaLabel="Search doctor appointments"
            isDark={isDark}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="min-w-0 w-full sm:w-auto">
            <FilterTabs
              options={APPOINTMENT_STATUS_FILTERS}
              value={statusFilter}
              onChange={handleStatusChange}
              isDark={isDark}
            />
          </div>

          <p
            className={cn(
              "shrink-0 text-xs font-medium sm:text-sm",
              isDark ? "text-slate-400" : "text-slate-500",
            )}
          >
            <span
              className={cn(
                "font-semibold",
                isDark ? "text-white" : "text-slate-900",
              )}
            >
              {totalAppointments}
            </span>{" "}
            {totalAppointments === 1 ? "appointment" : "appointments"} found
          </p>
        </div>

        <section className="min-w-0">
          <DoctorAppointmentList
            appointments={appointments}
            isLoading={isLoading}
            isError={isError}
            hasActiveFilters={hasActiveFilters}
            isDark={isDark}
            onClearFilters={handleClearFilters}
            onRetry={refetch}
          />
        </section>

        <div
          className={cn(
            "flex justify-center border-t pt-5 sm:pt-6",
            isDark ? "border-white/10" : "border-slate-200",
          )}
        >
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            isDark={isDark}
            ariaLabel="Doctor appointments pagination"
          />
        </div>
      </div>
    </div>
  );
};

export default DoctorAppointmentsPage;
