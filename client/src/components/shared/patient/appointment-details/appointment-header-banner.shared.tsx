import {
  ArrowLeft,
  Building2,
  CalendarClock,
  Hash,
  Printer,
  RefreshCw,
  Ticket,
  Video,
  XCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { STATUS_BADGE_MAP } from "./appointment-details.utils";
import type { AppointmentHeaderBannerProps } from "@/types/patient/appointment/patient-appointment.types";

const AppointmentHeaderBanner = ({
  appointment,
  onReschedule,
  onCancelClick,
}: AppointmentHeaderBannerProps) => {
  const navigate = useNavigate();

  const statusStyle =
    STATUS_BADGE_MAP[appointment.status] ?? STATUS_BADGE_MAP.PENDING;

  const canPrint =
    appointment.status === "CONFIRMED" || appointment.status === "COMPLETED";

  const canReschedule = appointment.status === "CONFIRMED";

  const canCancel =
    appointment.status === "PENDING" || appointment.status === "CONFIRMED";

  const canBookAgain =
    appointment.status === "CANCELLED" || appointment.status === "EXPIRED";

  return (
    <header className="w-full min-w-0 space-y-4 rounded-xl border border-gray-200/80 bg-white p-3.5 shadow-xs sm:space-y-5 sm:rounded-2xl sm:p-5 lg:p-6">
      {/* Navigation and Status */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-1.5 text-xs text-gray-500 sm:gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => navigate("/patient/my-appointments")}
            className="-ml-2 h-8 shrink-0 cursor-pointer gap-1 px-2 text-xs text-gray-600 hover:text-gray-900 sm:gap-1.5 sm:px-2.5"
          >
            <ArrowLeft size={14} />
            <span className="hidden xs:inline sm:inline">My Appointments</span>
            <span className="sm:hidden">Back</span>
          </Button>

          <span className="shrink-0 text-gray-300">/</span>

          <span
            title={appointment.appointmentNumber}
            className="min-w-0 truncate font-mono font-medium text-gray-700"
          >
            {appointment.appointmentNumber}
          </span>
        </div>

        <Badge
          variant="outline"
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:text-xs",
            statusStyle.badgeClass,
          )}
        >
          <span
            className={cn(
              "size-1.5 shrink-0 rounded-full",
              statusStyle.dotClass,
            )}
          />
          {statusStyle.label}
        </Badge>
      </div>

      <div className="flex min-w-0 flex-col gap-4 border-t border-gray-100 pt-4 sm:gap-5 sm:pt-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="min-w-0 flex-1 space-y-3 sm:space-y-3.5">
          <div className="min-w-0">
            <h1 className="wrap-break-word text-lg font-bold leading-tight tracking-tight text-gray-900 sm:text-xl lg:text-2xl">
              Appointment #{appointment.appointmentNumber}
            </h1>

            <p className="mt-1.5 wrap-break-word text-xs leading-relaxed text-gray-500 sm:text-sm">
              Consultation with{" "}
              <span className="font-semibold text-gray-700">
                {appointment.doctorName ?? "Assigned Specialist"}
              </span>
              {appointment.clinicName && (
                <>
                  {" at "}
                  <span className="font-medium text-gray-700">
                    {appointment.clinicName}
                  </span>
                </>
              )}
            </p>
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-md border border-gray-200/70 bg-gray-100 px-2 py-1 text-[11px] font-semibold text-gray-800 sm:px-2.5 sm:text-xs">
              <Hash size={12} className="shrink-0 text-gray-500" />
              <span className="truncate">{appointment.appointmentNumber}</span>
            </span>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-primary/15 bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary sm:px-2.5 sm:text-xs">
              <Ticket size={12} className="shrink-0" />
              Token #{appointment.tokenNumber}
            </span>

            <span className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-gray-200/80 bg-gray-50 px-2 py-1 text-[11px] font-medium text-gray-700 sm:px-2.5 sm:text-xs">
              {appointment.mode === "ONLINE" ? (
                <>
                  <Video size={12} className="shrink-0 text-primary" />
                  <span>Online Consultation</span>
                </>
              ) : (
                <>
                  <Building2 size={12} className="shrink-0 text-primary" />
                  <span>In-Clinic Visit</span>
                </>
              )}
            </span>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-start xl:max-w-[420px] xl:justify-end">
          {canPrint && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="h-9 w-full cursor-pointer gap-1.5 border-gray-200 px-2.5 text-xs font-medium text-gray-700 hover:bg-gray-50 sm:w-auto sm:px-3.5"
            >
              <Printer size={14} className="shrink-0" />
              Print
            </Button>
          )}

          {canReschedule && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onReschedule}
              className="h-9 w-full cursor-pointer gap-1.5 border-primary/30 px-2.5 text-xs font-semibold text-primary hover:border-primary/50 hover:bg-primary/5 sm:w-auto sm:px-3.5"
            >
              <CalendarClock size={14} className="shrink-0" />
              <span className="truncate">Re-schedule</span>
            </Button>
          )}

          {canCancel && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onCancelClick}
              className="h-9 w-full cursor-pointer gap-1.5 border-rose-200 px-2.5 text-xs font-semibold text-rose-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 sm:w-auto sm:px-3.5"
            >
              <XCircle size={14} className="shrink-0" />
              Cancel
            </Button>
          )}

          {canBookAgain && (
            <Button
              type="button"
              size="sm"
              onClick={() => navigate("/patient/doctors")}
              className="h-9 w-full cursor-pointer gap-1.5 px-2.5 text-xs font-semibold sm:w-auto sm:px-3.5"
            >
              <RefreshCw size={14} className="shrink-0" />
              <span className="truncate">Book Again</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default AppointmentHeaderBanner;
