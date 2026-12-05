import { CheckCircle2, Clock, CreditCard, FilePlus2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDateTime } from "./appointment-details.utils";
import type { ActivityItem, AppointmentActivityLogProps } from "@/types/patient-appointment.types";


const TONE_CLASSES: Record<ActivityItem["tone"], string> = {
  neutral: "bg-gray-100 text-gray-600 border-gray-200",
  success: "bg-emerald-50 text-emerald-600 border-emerald-200",
  danger: "bg-rose-50 text-rose-600 border-rose-200",
  warning: "bg-amber-50 text-amber-600 border-amber-200",
};

const AppointmentActivityLog = ({
  appointment,
}: AppointmentActivityLogProps) => {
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

  return (
    <section className="bg-white border border-gray-200/80 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">
            Activity & Audit Timeline
          </h2>
          <p className="text-xs text-gray-500">
            Chronological log of booking and payment events
          </p>
        </div>
        <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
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
                  TONE_CLASSES[item.tone],
                )}
              >
                <Icon size={14} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-0.5">
                  <p className="text-xs font-semibold text-gray-900">
                    {item.title}
                  </p>
                  <span className="text-[11px] text-gray-400 shrink-0">
                    {item.timestamp}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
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
