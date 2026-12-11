import {
  ArrowLeft,
  Building2,
  Hash,
  Printer,
  Ticket,
  Video,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { STATUS_BADGE_MAP } from "@/components/shared/patient/appointment-details/appointment-details.utils";
import type { DoctorAppointmentDetailsGenericProps } from "@/types/doctor-appointment.types";

const DoctorAppointmentHeaderBanner = ({
  appointment,
  isDark,
}: DoctorAppointmentDetailsGenericProps) => {
  const navigate = useNavigate();

  const statusStyle =
    STATUS_BADGE_MAP[appointment.status] ?? STATUS_BADGE_MAP.PENDING;

  const canPrint =
    appointment.status === "CONFIRMED" || appointment.status === "COMPLETED";

  const theme = {
    container: isDark
      ? "border-slate-700/70 bg-[#111f2e] shadow-black/10"
      : "border-gray-200/80 bg-white shadow-xs",

    breadcrumb: isDark ? "text-slate-400" : "text-gray-500",

    backButton: isDark
      ? "text-slate-300 hover:bg-slate-800 hover:text-white"
      : "text-gray-600 hover:text-gray-900",

    breadcrumbSeparator: isDark ? "text-slate-600" : "text-gray-300",

    appointmentNumber: isDark ? "text-slate-300" : "text-gray-700",

    divider: isDark ? "border-slate-700/70" : "border-gray-100",

    heading: isDark ? "text-white" : "text-gray-900",

    description: isDark ? "text-slate-400" : "text-gray-500",

    highlightedText: isDark ? "text-slate-200" : "text-gray-700",

    numberBadge: isDark
      ? "border-slate-600/70 bg-slate-800/80 text-slate-200"
      : "border-gray-200/70 bg-gray-100 text-gray-800",

    numberIcon: isDark ? "text-slate-400" : "text-gray-500",

    modeBadge: isDark
      ? "border-slate-600/70 bg-slate-800/60 text-slate-300"
      : "border-gray-200/80 bg-gray-50 text-gray-700",

    printButton: isDark
      ? "border-slate-600 bg-slate-800/70 text-slate-200 hover:bg-slate-700 hover:text-white"
      : "border-gray-200 text-gray-700 hover:bg-gray-50",
  };

  return (
    <header
      className={cn(
        "w-full min-w-0 space-y-4 rounded-xl border p-3.5 shadow-xs sm:space-y-5 sm:rounded-2xl sm:p-5 lg:p-6",
        theme.container,
      )}
    >
      {/* Breadcrumb and Status */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <div
          className={cn(
            "flex min-w-0 flex-1 items-center gap-1.5 text-xs sm:gap-2",
            theme.breadcrumb,
          )}
        >
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => navigate("/doctor/appointments")}
            className={cn(
              "-ml-2 h-8 shrink-0 cursor-pointer gap-1 px-2 text-xs sm:gap-1.5 sm:px-2.5",
              theme.backButton,
            )}
          >
            <ArrowLeft size={14} />
            <span className="hidden xs:inline sm:inline">Appointments</span>
            <span className="sm:hidden">Back</span>
          </Button>

          <span className={cn("shrink-0", theme.breadcrumbSeparator)}>/</span>

          <span
            title={appointment.appointmentNumber}
            className={cn(
              "min-w-0 truncate font-mono font-medium",
              theme.appointmentNumber,
            )}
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

      {/* Appointment Information */}
      <div
        className={cn(
          "flex min-w-0 flex-col gap-4 border-t pt-4 sm:gap-5 sm:pt-5 xl:flex-row xl:items-center xl:justify-between",
          theme.divider,
        )}
      >
        <div className="min-w-0 flex-1 space-y-3 sm:space-y-3.5">
          {/* Heading */}
          <div className="min-w-0">
            <h1
              className={cn(
                "wrap-break-word text-lg font-bold leading-tight tracking-tight sm:text-xl lg:text-2xl",
                theme.heading,
              )}
            >
              Appointment #{appointment.appointmentNumber}
            </h1>

            <p
              className={cn(
                "mt-1.5 wrap-break-word text-xs leading-relaxed sm:text-sm",
                theme.description,
              )}
            >
              Patient{" "}
              <span className={cn("font-semibold", theme.highlightedText)}>
                {appointment.patientName ?? "Patient"}
              </span>
              {appointment.clinicName && (
                <>
                  {" at "}
                  <span className={cn("font-medium", theme.highlightedText)}>
                    {appointment.clinicName}
                  </span>
                </>
              )}
            </p>
          </div>

          {/* Appointment Badges */}
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {/* Appointment Number */}
            <span
              className={cn(
                "inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-semibold sm:px-2.5 sm:text-xs",
                theme.numberBadge,
              )}
            >
              <Hash size={12} className={cn("shrink-0", theme.numberIcon)} />
              <span className="truncate">{appointment.appointmentNumber}</span>
            </span>

            {/* Token Number */}
            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-md border border-primary/20 bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary sm:px-2.5 sm:text-xs",
              )}
            >
              <Ticket size={12} className="shrink-0" />
              Token #{appointment.tokenNumber}
            </span>

            {/* Consultation Mode */}
            <span
              className={cn(
                "inline-flex max-w-full items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium sm:px-2.5 sm:text-xs",
                theme.modeBadge,
              )}
            >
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

        {/* Print Button */}
        {canPrint && (
          <div className="flex items-center sm:justify-start xl:justify-end">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className={cn(
                "h-9 cursor-pointer gap-1.5 px-3.5 text-xs font-medium",
                theme.printButton,
              )}
            >
              <Printer size={14} className="shrink-0" />
              Print
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default DoctorAppointmentHeaderBanner;
