import type { AppointmentCardProps } from "@/types/patient-appointment.types";
import { ShieldCheck, User } from "lucide-react";

const AppointmentPatientCard = ({
  appointment,
}: AppointmentCardProps) => {
  return (
    <section className="bg-white border border-gray-200/80 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">
            Patient Information
          </h2>
          <p className="text-xs text-gray-500">
            Registered profile attending this consultation
          </p>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">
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
            <h3 className="text-sm font-semibold text-gray-900">
              {appointment.patientName ?? "Patient"}
            </h3>
            <p className="text-xs text-gray-500">
              {appointment.patientNumber
                ? `Patient ID: ${appointment.patientNumber}`
                : "Registered Patient"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs">
          <div className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-100">
            <p className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">
              Relation
            </p>
            <p className="font-semibold text-gray-800 mt-0.5">
              {appointment.patientRelation ?? "SELF"}
            </p>
          </div>

          <div className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-100">
            <p className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">
              Gender
            </p>
            <p className="font-semibold text-gray-800 mt-0.5">
              {appointment.patientGender ?? "—"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentPatientCard;
