import type { AppointmentPatientCardProps } from "@/types/shared/appointment-details.types";
import { ShieldCheck, User } from "lucide-react";

const AppointmentPatientCard = ({
  appointment,
  isDark,
}: AppointmentPatientCardProps) => {
  const theme = {
    card: isDark
      ? "bg-[#111f2e] border-slate-700/70"
      : "bg-white border-gray-200/80",

    divider: isDark ? "border-slate-700/70" : "border-gray-100",

    heading: isDark ? "text-slate-100" : "text-gray-900",
    description: isDark ? "text-slate-400" : "text-gray-500",

    badge: isDark
      ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
      : "text-emerald-700 bg-emerald-50 border-emerald-200/80",

    patientName: isDark ? "text-slate-100" : "text-gray-900",
    patientNumber: isDark ? "text-slate-400" : "text-gray-500",

    infoCard: isDark
      ? "bg-slate-800/50 border-slate-700/70"
      : "bg-gray-50 border-gray-100",

    infoLabel: isDark ? "text-slate-400" : "text-gray-400",
    infoValue: isDark ? "text-slate-200" : "text-gray-800",
  };

  return (
    <section
      className={`border rounded-xl p-5 sm:p-6 space-y-4 shadow-xs ${theme.card}`}
    >
      <div
        className={`flex items-center justify-between border-b pb-3 ${theme.divider}`}
      >
        <div>
          <h2 className={`text-sm font-semibold ${theme.heading}`}>
            Patient Information
          </h2>
          <p className={`text-xs ${theme.description}`}>
            Registered profile attending this consultation
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1 text-[11px] font-medium border px-2 py-0.5 rounded-md ${theme.badge}`}
        >
          <ShieldCheck size={11} />
          Verified Profile
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/15">
            <User size={20} />
          </div>

          <div className="space-y-0.5">
            <h3 className={`text-sm font-semibold ${theme.patientName}`}>
              {appointment.patientName ?? "Patient"}
            </h3>

            <p className={`text-xs ${theme.patientNumber}`}>
              {appointment.patientNumber
                ? `Patient ID: ${appointment.patientNumber}`
                : "Registered Patient"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs">
          <div className={`px-3 py-2 rounded-lg border ${theme.infoCard}`}>
            <p
              className={`text-[10px] uppercase tracking-wider font-medium ${theme.infoLabel}`}
            >
              Relation
            </p>

            <p className={`font-semibold mt-0.5 ${theme.infoValue}`}>
              {appointment.patientRelation ?? "SELF"}
            </p>
          </div>

          <div className={`px-3 py-2 rounded-lg border ${theme.infoCard}`}>
            <p
              className={`text-[10px] uppercase tracking-wider font-medium ${theme.infoLabel}`}
            >
              Gender
            </p>

            <p className={`font-semibold mt-0.5 ${theme.infoValue}`}>
              {appointment.patientGender ?? "—"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentPatientCard;
