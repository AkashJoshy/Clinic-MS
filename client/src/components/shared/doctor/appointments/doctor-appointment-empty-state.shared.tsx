import { AlertTriangle, CalendarX2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DoctorAppointmentEmptyStateProps {
  hasActiveFilters: boolean;
  isError?: boolean;
  isDark: boolean;
  onClearFilters: () => void;
  onRetry?: () => void;
}

const DoctorAppointmentEmptyState = ({
  hasActiveFilters,
  isError = false,
  isDark,
  onClearFilters,
  onRetry,
}: DoctorAppointmentEmptyStateProps) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-20 px-4 text-center rounded-xl border border-dashed",
        isDark
          ? "bg-white/[0.02] border-white/10"
          : "bg-slate-50/70 border-slate-200",
      )}
    >
      <div
        className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center mb-4",
          isError
            ? isDark
              ? "bg-rose-500/10"
              : "bg-rose-50"
            : isDark
              ? "bg-white/5"
              : "bg-slate-100",
        )}
      >
        {isError ? (
          <AlertTriangle
            size={22}
            className={isDark ? "text-rose-400" : "text-rose-500"}
          />
        ) : (
          <CalendarX2
            size={22}
            className={isDark ? "text-slate-400" : "text-slate-400"}
          />
        )}
      </div>

      <h3
        className={cn(
          "text-base font-semibold mb-1",
          isDark ? "text-white" : "text-slate-900",
        )}
      >
        {isError ? "Unable to load appointments" : "No appointments found"}
      </h3>

      <p
        className={cn(
          "text-sm mb-5 max-w-sm",
          isDark ? "text-slate-400" : "text-slate-500",
        )}
      >
        {isError
          ? "Something went wrong while fetching your appointments. Please try again."
          : hasActiveFilters
            ? "Try adjusting your search query or switching the status filter."
            : "You don't have any patient appointments yet."}
      </p>

      {isError && onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          className={cn(
            "gap-1.5 cursor-pointer",
            isDark
              ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
              : "border-slate-200 text-slate-700 hover:bg-slate-100",
          )}
        >
          <RotateCcw size={14} />
          Retry
        </Button>
      )}

      {!isError && hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={onClearFilters}
          className={cn(
            "cursor-pointer",
            isDark
              ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
              : "border-slate-200 text-slate-700 hover:bg-slate-100",
          )}
        >
          Clear filters
        </Button>
      )}
    </div>
  );
};

export default DoctorAppointmentEmptyState;
