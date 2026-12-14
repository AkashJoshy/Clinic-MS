import {
  Building2,
  Calendar,
  Clock,
  FileText,
  Info,
  StickyNote,
  Ticket,
  Video,
} from "lucide-react";
import {
  formatAppointmentDate,
  formatDateTime,
} from "./appointment-details.utils";
import { cn } from "@/lib/utils";
import type { AppointmentSchedulePatientCardProps } from "@/types/doctor/doctor-appointment.types";

const AppointmentSchedulePatientCard = ({
  appointment,
  isDark,
}: AppointmentSchedulePatientCardProps) => {
  const isOnline = appointment.mode === "ONLINE";

  const theme = {
    container: isDark
      ? "bg-[#111f2e] border-slate-700/70"
      : "bg-white border-gray-200/80",

    heading: isDark ? "text-white" : "text-gray-900",

    description: isDark ? "text-slate-400" : "text-gray-500",

    mutedText: isDark ? "text-slate-500" : "text-gray-400",

    divider: isDark ? "border-slate-700/70" : "border-gray-100",

    metricCard: isDark
      ? "bg-slate-800/50 border-slate-700/70"
      : "bg-gray-50/80 border-gray-100",

    metricLabel: isDark ? "text-slate-500" : "text-gray-400",

    metricValue: isDark ? "text-slate-200" : "text-gray-900",

    instructionCard: isDark
      ? "bg-primary/[0.08] border-primary/20"
      : "bg-primary/5 border-primary/15",

    instructionHeading: isDark ? "text-slate-100" : "text-gray-900",

    instructionText: isDark ? "text-slate-400" : "text-gray-600",

    notesCard: isDark
      ? "bg-slate-800/40 border-slate-700/70"
      : "bg-gray-50/40 border-gray-100",

    notesHeading: isDark ? "text-slate-200" : "text-gray-800",

    notesText: isDark ? "text-slate-400" : "text-gray-600",

    notesIcon: isDark ? "text-slate-500" : "text-gray-400",
  };

  return (
    <section
      className={cn(
        "space-y-5 rounded-xl border p-5 shadow-xs transition-colors sm:p-6",
        theme.container,
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "flex items-center justify-between border-b pb-3",
          theme.divider,
        )}
      >
        <div>
          <h2 className={cn("text-sm font-semibold", theme.heading)}>
            Consultation & Clinical Intake
          </h2>

          <p className={cn("text-xs", theme.description)}>
            Scheduled slot, consultation mode, and clinical notes
          </p>
        </div>

        <span
          className={cn(
            "text-[11px] font-medium uppercase tracking-wider",
            theme.mutedText,
          )}
        >
          Visit Overview
        </span>
      </div>

      {/* 4-Tile Key Metrics Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {/* Visit Date */}
        <div
          className={cn("space-y-1 rounded-lg border p-3.5", theme.metricCard)}
        >
          <p
            className={cn(
              "text-[11px] font-medium uppercase tracking-wider",
              theme.metricLabel,
            )}
          >
            Visit Date
          </p>

          <p
            className={cn(
              "flex items-center gap-1.5 text-xs font-semibold",
              theme.metricValue,
            )}
          >
            <Calendar size={13} className="shrink-0 text-primary" />
            {formatAppointmentDate(appointment.date)}
          </p>
        </div>

        {/* Token Number */}
        <div
          className={cn("space-y-1 rounded-lg border p-3.5", theme.metricCard)}
        >
          <p
            className={cn(
              "text-[11px] font-medium uppercase tracking-wider",
              theme.metricLabel,
            )}
          >
            Token Number
          </p>

          <p
            className={cn(
              "flex items-center gap-1.5 text-xs font-semibold",
              theme.metricValue,
            )}
          >
            <Ticket size={13} className="shrink-0 text-primary" />
            Token #{appointment.tokenNumber}
          </p>
        </div>

        {/* Consultation Mode */}
        <div
          className={cn("space-y-1 rounded-lg border p-3.5", theme.metricCard)}
        >
          <p
            className={cn(
              "text-[11px] font-medium uppercase tracking-wider",
              theme.metricLabel,
            )}
          >
            Consultation Mode
          </p>

          <p
            className={cn(
              "flex items-center gap-1.5 text-xs font-semibold",
              theme.metricValue,
            )}
          >
            {isOnline ? (
              <>
                <Video size={13} className="shrink-0 text-primary" />
                Online Video
              </>
            ) : (
              <>
                <Building2 size={13} className="shrink-0 text-primary" />
                In-Clinic Visit
              </>
            )}
          </p>
        </div>

        {/* Booked On */}
        <div
          className={cn("space-y-1 rounded-lg border p-3.5", theme.metricCard)}
        >
          <p
            className={cn(
              "text-[11px] font-medium uppercase tracking-wider",
              theme.metricLabel,
            )}
          >
            Booked On
          </p>

          <p
            className={cn(
              "flex items-center gap-1.5 text-xs font-semibold",
              theme.metricValue,
            )}
          >
            <Clock size={13} className="shrink-0 text-primary" />
            {formatDateTime(appointment.createdAt) ?? "—"}
          </p>
        </div>
      </div>

      {/* Pre-Visit Instructions */}
      <div
        className={cn(
          "flex items-start gap-2.5 rounded-lg border p-3.5 text-xs",
          theme.instructionCard,
        )}
      >
        <Info size={15} className="mt-0.5 shrink-0 text-primary" />

        <div className="space-y-0.5">
          <p className={cn("font-semibold", theme.instructionHeading)}>
            {isOnline
              ? "Online Consultation Preparation"
              : "In-Clinic Visit Preparation"}
          </p>

          <p className={cn("leading-relaxed", theme.instructionText)}>
            {isOnline
              ? "Please join the session 10 minutes before your token turn. Keep previous prescriptions, lab reports, and a stable internet connection ready."
              : "Please arrive at the clinic reception 15 minutes prior to your token turn with a valid photo ID and any relevant medical records."}
          </p>
        </div>
      </div>

      {/* Clinical Reason & Notes */}
      <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
        {/* Reason for Visit */}
        <div
          className={cn("space-y-1.5 rounded-lg border p-3.5", theme.notesCard)}
        >
          <p
            className={cn(
              "flex items-center gap-1.5 text-xs font-semibold",
              theme.notesHeading,
            )}
          >
            <FileText size={13} className={theme.notesIcon} />
            Reason for Visit
          </p>

          <p className={cn("text-xs leading-relaxed", theme.notesText)}>
            {appointment.reason || "No specific reason provided."}
          </p>
        </div>

        {/* Additional Notes */}
        <div
          className={cn("space-y-1.5 rounded-lg border p-3.5", theme.notesCard)}
        >
          <p
            className={cn(
              "flex items-center gap-1.5 text-xs font-semibold",
              theme.notesHeading,
            )}
          >
            <StickyNote size={13} className={theme.notesIcon} />
            Additional Notes
          </p>

          <p className={cn("text-xs leading-relaxed", theme.notesText)}>
            {appointment.notes || "No additional notes added."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSchedulePatientCard;
