import { CalendarX2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AppointmentEmptyStateProps } from "@/types/patient/appointment/patient-appointment.types";

const AppointmentEmptyState = ({
  hasActiveFilters,
  onClearFilters,
}: AppointmentEmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center bg-gray-50/40 rounded-xl border border-dashed border-gray-200">
      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <CalendarX2 size={22} className="text-gray-400" />
      </div>
      <h3 className="text-base font-semibold text-gray-900 mb-1">
        No appointments found
      </h3>
      <p className="text-sm text-gray-500 mb-5 max-w-xs">
        {hasActiveFilters
          ? "Try changing your search terms or switching the status filter."
          : "You don't have any appointments matching this view yet."}
      </p>
      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={onClearFilters}
          className="border-gray-200 text-gray-700 hover:text-gray-900 hover:bg-gray-50"
        >
          Clear filters
        </Button>
      )}
    </div>
  );
};

export default AppointmentEmptyState;
