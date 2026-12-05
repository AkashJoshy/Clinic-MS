import { motion } from "framer-motion";
import {
  AlertCircle,
  CalendarCheck,
  Check,
  Clock,
  CreditCard,
  FileCheck2,
  Stethoscope,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PatientAppointmentDetails } from "@/types/patient";
import {
  formatAppointmentDate,
  formatDateTime,
} from "./appointment-details.utils";
import type { AppointmentRoadmapProps, RoadmapStep, StepState } from "@/types/patient-appointment.types";

function buildRoadmapSteps(appointment: PatientAppointmentDetails): RoadmapStep[] {
  const { status, paymentStatus } = appointment;
  const isPaid = paymentStatus === "PAID";
  const isCancelled = status === "CANCELLED";
  const isExpired = status === "EXPIRED";
  const isNoShow = status === "NO_SHOW";
  const isCompleted = status === "COMPLETED";
  const isConfirmed = status === "CONFIRMED";

  const step1: RoadmapStep = {
    id: "booked",
    title: "Booking Created",
    subtitle: `Ref #${appointment.appointmentNumber}`,
    timestamp: formatDateTime(appointment.createdAt),
    state: "completed",
    statusTag: "Completed",
    icon: FileCheck2,
  };

  let step2State: StepState = "current";
  let step2Tag = "Action Needed";
  if (isPaid || isConfirmed || isCompleted) {
    step2State = "completed";
    step2Tag = "Verified";
  } else if (paymentStatus === "FAILED" || isCancelled || isExpired) {
    step2State = isPaid ? "completed" : "error";
    step2Tag = isPaid ? "Verified" : "Halted";
  }

  const step2: RoadmapStep = {
    id: "payment",
    title: isPaid ? "Payment Confirmed" : "Payment & Confirmation",
    subtitle: isPaid
      ? `Paid via ${appointment.paymentSource}`
      : paymentStatus === "FAILED"
        ? "Payment failed"
        : `Awaiting ${appointment.paymentSource} payment`,
    timestamp: isPaid ? formatDateTime(appointment.updatedAt) : null,
    state: step2State,
    statusTag: step2Tag,
    icon: CreditCard,
  };

  let step3State: StepState = "upcoming";
  let step3Tag = "Scheduled";
  if (isCompleted || isNoShow) {
    step3State = "completed";
    step3Tag = "Arrived";
  } else if (isConfirmed) {
    step3State = "current";
    step3Tag = "Up Next";
  } else if (isCancelled || isExpired) {
    step3State = "upcoming";
    step3Tag = "Skipped";
  }

  const step3: RoadmapStep = {
    id: "scheduled",
    title: "Visit Scheduled",
    subtitle: `Token #${appointment.tokenNumber} · ${
      appointment.mode === "ONLINE" ? "Online" : "In-Clinic"
    }`,
    timestamp: formatAppointmentDate(appointment.date),
    state: step3State,
    statusTag: step3Tag,
    icon: CalendarCheck,
  };

  let step4: RoadmapStep = {
    id: "outcome",
    title: "Consultation Completed",
    subtitle: "Visit & prescription finalized",
    timestamp: formatDateTime(appointment.completedAt),
    state: isCompleted ? "completed" : "upcoming",
    statusTag: isCompleted ? "Done" : "Pending",
    icon: Stethoscope,
  };

  if (isCancelled) {
    step4 = {
      id: "outcome",
      title: "Appointment Cancelled",
      subtitle: appointment.cancellationReason || "Booking was cancelled",
      timestamp: formatDateTime(appointment.cancelledAt),
      state: "error",
      statusTag: "Cancelled",
      icon: X,
    };
  } else if (isExpired) {
    step4 = {
      id: "outcome",
      title: "Appointment Expired",
      subtitle: "Reservation window elapsed",
      timestamp: formatDateTime(appointment.updatedAt),
      state: "error",
      statusTag: "Expired",
      icon: Clock,
    };
  } else if (isNoShow) {
    step4 = {
      id: "outcome",
      title: "Marked as No-Show",
      subtitle: "Patient did not attend",
      timestamp: formatDateTime(appointment.updatedAt),
      state: "error",
      statusTag: "No-Show",
      icon: AlertCircle,
    };
  }

  return [step1, step2, step3, step4];
}

const NODE_STYLES: Record<StepState, string> = {
  completed: "bg-emerald-600 border-emerald-600 text-white shadow-sm",
  current:
    "bg-primary border-primary text-white ring-4 ring-primary/15 shadow-sm",
  upcoming: "bg-white border-gray-300 text-gray-400",
  error: "bg-rose-600 border-rose-600 text-white ring-4 ring-rose-100 shadow-sm",
};

const TAG_STYLES: Record<StepState, string> = {
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  current: "bg-primary/10 text-primary border-primary/20",
  upcoming: "bg-gray-100 text-gray-500 border-gray-200",
  error: "bg-rose-50 text-rose-700 border-rose-200",
};

const AppointmentRoadmap = ({ appointment }: AppointmentRoadmapProps) => {
  const steps = buildRoadmapSteps(appointment);

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      aria-label="Appointment progress roadmap"
      className="bg-white border border-gray-200/80 rounded-xl p-5 sm:p-6 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-5 border-b border-gray-100">
        <div>
          <h2 className="text-sm font-semibold text-gray-900">
            Appointment Tracking Roadmap
          </h2>
          <p className="text-xs text-gray-500">
            Real-time lifecycle from reservation to consultation completion
          </p>
        </div>

        <span className="text-xs font-medium text-gray-600 bg-gray-50 px-3 py-1 rounded-lg border border-gray-200/70 self-start sm:self-auto">
          Scheduled Date:{" "}
          <span className="font-semibold text-gray-900">
            {formatAppointmentDate(appointment.date)}
          </span>
        </span>
      </div>

      <div className="hidden md:grid grid-cols-4 gap-4 relative">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isLast = idx === steps.length - 1;
          const nextStep = steps[idx + 1];
          const connectorDone =
            step.state === "completed" &&
            nextStep &&
            (nextStep.state === "completed" || nextStep.state === "current");
          const connectorError =
            nextStep && nextStep.state === "error" && step.state !== "upcoming";

          return (
            <div key={step.id} className="relative flex flex-col items-start">
              {!isLast && (
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute top-5 left-10 right-[-16px] h-0.5 rounded-full transition-colors",
                    connectorDone
                      ? "bg-emerald-500"
                      : connectorError
                        ? "bg-rose-300"
                        : "bg-gray-200",
                  )}
                />
              )}

              <div
                className={cn(
                  "relative z-10 w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all",
                  NODE_STYLES[step.state],
                )}
              >
                {step.state === "completed" ? (
                  <Check size={17} strokeWidth={2.5} />
                ) : (
                  <Icon size={17} />
                )}
              </div>

              <div className="mt-3 pr-2 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <p
                    className={cn(
                      "text-xs font-semibold",
                      step.state === "upcoming"
                        ? "text-gray-400"
                        : step.state === "error"
                          ? "text-rose-700"
                          : "text-gray-900",
                    )}
                  >
                    {step.title}
                  </p>
                  <span
                    className={cn(
                      "text-[10px] font-semibold px-1.5 py-0.5 rounded border",
                      TAG_STYLES[step.state],
                    )}
                  >
                    {step.statusTag}
                  </span>
                </div>

                <p className="text-xs text-gray-500 leading-snug">
                  {step.subtitle}
                </p>
                {step.timestamp && (
                  <p className="text-[11px] font-medium text-gray-400">
                    {step.timestamp}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Vertical Route-Map */}
      <div className="md:hidden space-y-0">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isLast = idx === steps.length - 1;

          return (
            <div key={step.id} className="relative flex gap-3.5 pb-6 last:pb-0">
              {!isLast && (
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute left-[18px] top-9 bottom-0 w-0.5",
                    step.state === "completed"
                      ? "bg-emerald-500"
                      : "bg-gray-200",
                  )}
                />
              )}

              <div
                className={cn(
                  "relative z-10 w-9 h-9 rounded-full border-2 flex items-center justify-center shrink-0",
                  NODE_STYLES[step.state],
                )}
              >
                {step.state === "completed" ? (
                  <Check size={15} strokeWidth={2.5} />
                ) : (
                  <Icon size={15} />
                )}
              </div>

              <div className="pt-0.5 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p
                    className={cn(
                      "text-xs font-semibold",
                      step.state === "upcoming"
                        ? "text-gray-400"
                        : step.state === "error"
                          ? "text-rose-700"
                          : "text-gray-900",
                    )}
                  >
                    {step.title}
                  </p>
                  <span
                    className={cn(
                      "text-[10px] font-semibold px-1.5 py-0.5 rounded border",
                      TAG_STYLES[step.state],
                    )}
                  >
                    {step.statusTag}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{step.subtitle}</p>
                {step.timestamp && (
                  <p className="text-[11px] text-gray-400">{step.timestamp}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default AppointmentRoadmap;
