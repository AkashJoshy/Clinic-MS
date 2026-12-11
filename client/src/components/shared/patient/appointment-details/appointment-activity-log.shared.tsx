import {
  CheckCircle2,
  Clock,
  CreditCard,
  FilePlus2,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDateTime } from "./appointment-details.utils";
import type {
  ActivityItem,
  AppointmentActivityLogProps,
} from "@/types/patient-appointment.types";

interface AppointmentActivityLogComponentProps extends AppointmentActivityLogProps {
  isDark: boolean;
}

const TONE_CLASSES: Record<
  ActivityItem["tone"],
  { light: string; dark: string }
> = {
  neutral: {
    light: "bg-gray-100 text-gray-600 border-gray-200",
    dark: "bg-slate-800 text-slate-300 border-slate-700",
  },
  success: {
    light: "bg-emerald-50 text-emerald-600 border-emerald-200",
    dark: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  danger: {
    light: "bg-rose-50 text-rose-600 border-rose-200",
    dark: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  },
  warning: {
    light: "bg-amber-50 text-amber-600 border-amber-200",
    dark: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
};

const AppointmentActivityLog = ({
  appointment,
  isDark,
}: AppointmentActivityLogComponentProps) => {
  const items: ActivityItem[] = [];

  if (appointment.createdAt) {
    items.push({
      id: "created",
      title: "Appointment Reservation Created",
      description: `Booking #${appointment.appointmentNumber} generated for Token #${appointment.tokenNumber}.`,
      timestamp: formatDateTime(appointment.createdAt) ?? "",
      tone: "neutral",
      icon: FilePlus2,
    });
  }

  if (appointment.paymentStatus === "PAID") {
    items.push({
      id: "paid",
      title: "Payment Verified",
      description: `Payment completed via ${appointment.paymentSource}${
        appointment.paymentId ? ` (${appointment.paymentId})` : ""
      }.`,
      timestamp:
        formatDateTime(appointment.updatedAt ?? appointment.createdAt) ?? "",
      tone: "success",
      icon: CreditCard,
    });
  } else if (appointment.paymentStatus === "PENDING") {
    items.push({
      id: "payment-pending",
      title: "Awaiting Payment Confirmation",
      description: `Payment via ${appointment.paymentSource} is currently pending.`,
      timestamp:
        formatDateTime(appointment.slotHeldUntil ?? appointment.updatedAt) ??
        "Pending",
      tone: "warning",
      icon: Clock,
    });
  }

  if (appointment.completedAt) {
    items.push({
      id: "completed",
      title: "Consultation Completed",
      description: "Your appointment was marked as completed.",
      timestamp: formatDateTime(appointment.completedAt) ?? "",
      tone: "success",
      icon: CheckCircle2,
    });
  }

  if (appointment.cancelledAt) {
    items.push({
      id: "cancelled",
      title: "Appointment Cancelled",
      description:
        appointment.cancellationReason || "The booking was cancelled.",
      timestamp: formatDateTime(appointment.cancelledAt) ?? "",
      tone: "danger",
      icon: XCircle,
    });
  }

  if (items.length === 0) return null;

  const theme = {
    card: isDark
      ? "bg-[#111f2e] border-slate-700/70"
      : "bg-white border-gray-200/80",

    divider: isDark ? "border-slate-700/70" : "border-gray-100",

    heading: isDark ? "text-slate-100" : "text-gray-900",
    description: isDark ? "text-slate-400" : "text-gray-500",
    timestamp: isDark ? "text-slate-500" : "text-gray-400",
    history: isDark ? "text-slate-500" : "text-gray-400",
  };

  return (
    <section
      className={cn(
        "border rounded-xl p-5 sm:p-6 space-y-4 shadow-xs",
        theme.card,
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between border-b pb-3",
          theme.divider,
        )}
      >
        <div>
          <h2 className={cn("text-sm font-semibold", theme.heading)}>
            Activity & Audit Timeline
          </h2>

          <p className={cn("text-xs", theme.description)}>
            Chronological log of booking and payment events
          </p>
        </div>

        <span
          className={cn(
            "text-[11px] font-medium uppercase tracking-wider",
            theme.history,
          )}
        >
          History
        </span>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.id} className="flex items-start gap-3">
              <div
                className={cn(
                  "w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5",
                  TONE_CLASSES[item.tone][isDark ? "dark" : "light"],
                )}
              >
                <Icon size={14} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-0.5">
                  <p className={cn("text-xs font-semibold", theme.heading)}>
                    {item.title}
                  </p>

                  <span className={cn("text-[11px] shrink-0", theme.timestamp)}>
                    {item.timestamp}
                  </span>
                </div>

                <p
                  className={cn(
                    "text-xs mt-0.5 leading-relaxed",
                    theme.description,
                  )}
                >
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AppointmentActivityLog;
