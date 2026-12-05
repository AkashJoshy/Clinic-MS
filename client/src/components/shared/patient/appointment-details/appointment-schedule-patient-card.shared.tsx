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
import type { AppointmentCardProps } from "@/types/patient-appointment.types";

const AppointmentSchedulePatientCard = ({
  appointment,
}: AppointmentCardProps) => {
  const isOnline = appointment.mode === "ONLINE";

  return (
    <section className="bg-white border border-gray-200/80 rounded-xl p-5 sm:p-6 space-y-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">
            Consultation & Clinical Intake
          </h2>
          <p className="text-xs text-gray-500">
            Scheduled slot, consultation mode, and clinical notes
          </p>
        </div>
        <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
          Visit Overview
        </span>
      </div>

      {/* 4-Tile Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-lg bg-gray-50/80 border border-gray-100 space-y-1">
          <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">
            Visit Date
          </p>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-900">
            <Calendar size={13} className="text-primary shrink-0" />
            {formatAppointmentDate(appointment.date)}
          </p>
        </div>

        <div className="p-3.5 rounded-lg bg-gray-50/80 border border-gray-100 space-y-1">
          <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">
            Token Number
          </p>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-900">
            <Ticket size={13} className="text-primary shrink-0" />
            Token #{appointment.tokenNumber}
          </p>
        </div>

        <div className="p-3.5 rounded-lg bg-gray-50/80 border border-gray-100 space-y-1">
          <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">
            Consultation Mode
          </p>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-900">
            {isOnline ? (
              <>
                <Video size={13} className="text-primary shrink-0" />
                Online Video
              </>
            ) : (
              <>
                <Building2 size={13} className="text-primary shrink-0" />
                In-Clinic Visit
              </>
            )}
          </p>
        </div>

        <div className="p-3.5 rounded-lg bg-gray-50/80 border border-gray-100 space-y-1">
          <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">
            Booked On
          </p>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-900">
            <Clock size={13} className="text-primary shrink-0" />
            {formatDateTime(appointment.createdAt) ?? "—"}
          </p>
        </div>
      </div>

      {/* Pre-Visit Instructions */}
      <div className="p-3.5 rounded-lg bg-primary/5 border border-primary/15 flex items-start gap-2.5 text-xs text-gray-700">
        <Info size={15} className="text-primary mt-0.5 shrink-0" />
        <div className="space-y-0.5">
          <p className="font-semibold text-gray-900">
            {isOnline
              ? "Online Consultation Preparation"
              : "In-Clinic Visit Preparation"}
          </p>
          <p className="text-gray-600 leading-relaxed">
            {isOnline
              ? "Please join the session 10 minutes before your token turn. Keep previous prescriptions, lab reports, and a stable internet connection ready."
              : "Please arrive at the clinic reception 15 minutes prior to your token turn with a valid photo ID and any relevant medical records."}
          </p>
        </div>
      </div>

      {/* Clinical Reason & Notes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div className="p-3.5 rounded-lg border border-gray-100 bg-gray-50/40 space-y-1.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-800">
            <FileText size={13} className="text-gray-400" />
            Reason for Visit
          </p>
          <p className="text-xs text-gray-600 leading-relaxed">
            {appointment.reason || "No specific reason provided."}
          </p>
        </div>

        <div className="p-3.5 rounded-lg border border-gray-100 bg-gray-50/40 space-y-1.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-800">
            <StickyNote size={13} className="text-gray-400" />
            Additional Notes
          </p>
          <p className="text-xs text-gray-600 leading-relaxed">
            {appointment.notes || "No additional notes added."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSchedulePatientCard;
