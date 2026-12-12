import { useAuthStore } from "@/store";
import { Activity, Calendar, Clock, ShieldCheck } from "lucide-react";

const PatientInfo = () => {
  const activePatient = useAuthStore((state) => state.activePatient);
  const { patient: user } = useAuthStore((state) => state.users);
  const { primaryColor } = useAuthStore((state) => state.platform);

  const diffInMs = activePatient?.patient?.updatedAt
    ? new Date().getTime() -
      new Date(activePatient.patient?.updatedAt).getTime()
    : null;

  const diffInDays =
    diffInMs !== null ? Math.floor(diffInMs / (1000 * 60 * 60 * 24)) : null;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/60">
      <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-900">
        <ShieldCheck className="h-5 w-5" style={{ color: primaryColor }} />
        Account Overview
      </h3>
      <div className="space-y-3.5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <span className="flex items-center gap-2 text-sm text-slate-500">
            <Calendar className="h-4 w-4" />
            Member Since
          </span>
          <span className="text-sm font-medium text-slate-900">
            {activePatient?.patient?.createdAt
              ? new Date(activePatient.patient?.createdAt).toLocaleDateString(
                  "en-us",
                  {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  },
                )
              : "—"}
          </span>
        </div>

        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <span className="flex items-center gap-2 text-sm text-slate-500">
            <Activity className="h-4 w-4" />
            Status
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              user?.isActive
                ? "bg-emerald-500/15 text-emerald-600"
                : "bg-rose-500/15 text-rose-600"
            }`}
          >
            {user?.isActive ? "Active" : "Inactive"}
          </span>
        </div>

        <div className="flex items-center justify-between pt-0.5">
          <span className="flex items-center gap-2 text-sm text-slate-500">
            <Clock className="h-4 w-4" />
            Last Updated
          </span>
          <span className="text-sm font-medium text-slate-900">
            {diffInDays !== null && diffInDays >= 0
              ? diffInDays === 0
                ? "Today"
                : `${diffInDays} days ago`
              : "—"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PatientInfo;
