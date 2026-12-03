import { CalendarDays, Check, ChevronRight, Clock3 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type {
  BookingDoctor,
  UpcomingBookingDate,
  DoctorClinicAvailabilityItem,
} from "@/types/booking.types";
import type { Shift } from "@/types/doctor-clinic";

interface DateTimeSelectionStepProps {
  doctor: BookingDoctor;
  upcomingDates: UpcomingBookingDate[];
  availabilityData: DoctorClinicAvailabilityItem[];
  isLoading: boolean;
  selectedDate: string | null;
  shifts: Shift[];
  selectedTimeSlot: string | null;
  onSelectDate: (dateStr: string) => void;
  onSelectTimeSlot: (slot: string) => void;
  totalTokenNumber?: string;
  primaryColor?: string;
}

export const DateTimeSelectionStep = ({
  upcomingDates,
  availabilityData,
  isLoading,
  selectedDate,
  shifts,
  onSelectDate,
  totalTokenNumber,
  primaryColor,
}: DateTimeSelectionStepProps) => {
  const selectedDateObject = selectedDate
    ? upcomingDates.find((date) => date.dateStr === selectedDate)
    : null;

  const getAvailability = (dateStr: string) =>
    availabilityData.find((item) => item.date === dateStr);

  const isDateAvailable = (dateStr: string) =>
    getAvailability(dateStr)?.isAvailable ?? false;

  const availableDatesCount = availabilityData.filter(
    (item) => item.isAvailable,
  ).length;

  return (
    <section id="all-clinic-slots" className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <div
            className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10"
            style={{
              backgroundColor: primaryColor ? `${primaryColor}18` : undefined,
              color: primaryColor || undefined,
            }}
          >
            <CalendarDays size={20} />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-gray-900">
                Select Appointment Date
              </h2>
              <span className="rounded-md bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-500">
                STEP 04
              </span>
            </div>

            <p className="mt-0.5 text-xs text-gray-500">
              Choose a date that works for your schedule
            </p>
          </div>
        </div>

        {!isLoading && availabilityData.length > 0 && (
          <div className="flex items-center gap-2 self-start rounded-lg bg-emerald-50 px-3 py-2 sm:self-auto">
            <span className="size-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-700">
              {availableDatesCount} available{" "}
              {availableDatesCount === 1 ? "date" : "dates"}
            </span>
          </div>
        )}
      </div>

      {/* Date selection */}
      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Available Dates
          </label>

          <span className="text-[11px] text-gray-400">Select one date</span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-[104px] rounded-xl" />
            ))}
          </div>
        ) : availabilityData.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/70 px-4 py-8 text-center">
            <CalendarDays className="mx-auto size-8 text-gray-300" />
            <p className="mt-3 text-sm font-semibold text-gray-700">
              No availability information
            </p>
            <p className="mt-1 text-xs text-gray-500">
              We couldn't load the available dates. Please try again.
            </p>
          </div>
        ) : (
          <div className="max-h-[350px] overflow-y-auto grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
            {upcomingDates.map((date) => {
              const availability = getAvailability(date.dateStr);
              const isAvailable = availability?.isAvailable ?? false;
              const isSelected = selectedDate === date.dateStr;

              return (
                <button
                  key={date.dateStr}
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => onSelectDate(date.dateStr)}
                  title={
                    isAvailable
                      ? `${availability?.shiftsCount ?? 0} shifts available`
                      : "No availability on this date"
                  }
                  className={`relative flex min-h-[104px] flex-col items-center justify-center rounded-xl border p-3 text-center transition-all duration-200 ${
                    isSelected
                      ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                      : isAvailable
                        ? "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                        : "cursor-not-allowed border-dashed border-gray-200 bg-gray-50/60 opacity-50"
                  }`}
                  style={{
                    borderColor: isSelected
                      ? primaryColor || undefined
                      : undefined,
                    backgroundColor: isSelected
                      ? primaryColor
                        ? `${primaryColor}0D`
                        : undefined
                      : undefined,
                  }}
                >
                  {isSelected && (
                    <span
                      className="absolute right-2 top-2 flex size-5 items-center justify-center rounded-full text-white"
                      style={{
                        backgroundColor: primaryColor || undefined,
                      }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </span>
                  )}

                  <span
                    className={`text-[11px] font-semibold uppercase tracking-wide ${
                      isSelected
                        ? "text-primary"
                        : isAvailable
                          ? "text-gray-500"
                          : "text-gray-400"
                    }`}
                    style={{
                      color: isSelected ? primaryColor || undefined : undefined,
                    }}
                  >
                    {date.isToday
                      ? "Today"
                      : date.isTomorrow
                        ? "Tomorrow"
                        : date.dayName}
                  </span>

                  <span
                    className={`my-1 text-2xl font-bold tracking-tight ${
                      isAvailable ? "text-gray-900" : "text-gray-400"
                    }`}
                  >
                    {date.dayNumber}
                  </span>

                  <span className="text-[11px] font-medium text-gray-400">
                    {date.monthName}
                  </span>

                  <span
                    className={`mt-2 text-[10px] font-semibold ${
                      isSelected
                        ? "text-primary"
                        : isAvailable
                          ? "text-emerald-600"
                          : "text-gray-400"
                    }`}
                    style={{
                      color: isSelected ? primaryColor || undefined : undefined,
                    }}
                  >
                    {isAvailable
                      ? `${availability?.shiftsCount ?? 0} ${
                          availability?.shiftsCount === 1 ? "shift" : "shifts"
                        }`
                      : "Unavailable"}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Legend */}
        {!isLoading && availabilityData.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-gray-100 pt-4">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500" />
              <span className="text-[11px] text-gray-500">Available</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-gray-300" />
              <span className="text-[11px] text-gray-500">Unavailable</span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className="size-2 rounded-full"
                style={{
                  backgroundColor: primaryColor || "#6366f1",
                }}
              />
              <span className="text-[11px] text-gray-500">Selected</span>
            </div>
          </div>
        )}

        {/* Selected date summary */}
        {selectedDate && selectedDateObject && (
          <div
            className="mt-5 flex items-center justify-between gap-3 rounded-xl border p-4"
            style={{
              borderColor: primaryColor ? `${primaryColor}35` : "#e5e7eb",
              backgroundColor: primaryColor ? `${primaryColor}08` : "#f9fafb",
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white"
                style={{
                  color: primaryColor || undefined,
                }}
              >
                <Clock3 size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  Selected Appointment Date
                </p>

                <p className="mt-0.5 truncate text-sm font-bold text-gray-900">
                  {selectedDateObject.formattedFull}
                </p>

                <div className="mt-3">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                    Doctor Available Shifts
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    {shifts.map((shift, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2"
                      >
                        <Clock3 size={13} className="text-gray-500" />

                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-gray-800">
                            {shift.startTime} – {shift.endTime}
                          </span>
                          <span className="text-[9px] font-medium uppercase tracking-wide text-gray-500">
                            {shift.mode === "BOTH"
                              ? "Online & Offline"
                              : shift.mode}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-2 text-xs font-semibold text-gray-600">
                  Total Tokens: {totalTokenNumber ?? "—"}
                </p>

              </div>
            </div>

            <ChevronRight size={18} className="shrink-0 text-gray-400" />
          </div>
        )}

        {!selectedDate && !isLoading && availabilityData.length > 0 && (
          <div className="mt-5 rounded-xl border border-dashed border-gray-200 bg-gray-50/70 px-4 py-3 text-center">
            <p className="text-xs text-gray-500">
              Select an available date to continue with your appointment.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
