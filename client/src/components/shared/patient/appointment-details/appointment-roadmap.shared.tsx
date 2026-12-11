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
import type {
  AppointmentRoadmapProps,
  RoadmapStep,
  StepState,
} from "@/types/patient-appointment.types";

interface AppointmentRoadmapComponentProps extends AppointmentRoadmapProps {
  isDark: boolean;
}

function buildRoadmapSteps(
  appointment: PatientAppointmentDetails,
): RoadmapStep[] {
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
  error:
    "bg-rose-600 border-rose-600 text-white ring-4 ring-rose-100 shadow-sm",
};

const TAG_STYLES: Record<StepState, string> = {
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  current: "bg-primary/10 text-primary border-primary/20",
  upcoming: "bg-gray-100 text-gray-500 border-gray-200",
  error: "bg-rose-50 text-rose-700 border-rose-200",
};

const AppointmentRoadmap = ({
  appointment,
  isDark,
}: AppointmentRoadmapComponentProps) => {
  const steps = buildRoadmapSteps(appointment);

  const theme = {
    container: isDark
      ? "bg-[#111f2e] border-slate-700/70 shadow-black/10"
      : "bg-white border-gray-200/80 shadow-xs",

    heading: isDark ? "text-white" : "text-gray-900",

    description: isDark ? "text-slate-400" : "text-gray-500",

    scheduledBadge: isDark
      ? "bg-slate-800 border-slate-600/70 text-slate-300"
      : "bg-gray-50 border-gray-200/70 text-gray-600",

    scheduledDate: isDark ? "text-white" : "text-gray-900",

    divider: isDark ? "border-slate-700/70" : "border-gray-100",

    upcomingNode: isDark
      ? "bg-slate-800 border-slate-600 text-slate-500"
      : "bg-white border-gray-300 text-gray-400",

    upcomingTitle: isDark ? "text-slate-500" : "text-gray-400",

    normalTitle: isDark ? "text-slate-200" : "text-gray-900",

    errorTitle: isDark ? "text-rose-400" : "text-rose-700",

    subtitle: isDark ? "text-slate-400" : "text-gray-500",

    timestamp: isDark ? "text-slate-500" : "text-gray-400",

    pendingConnector: isDark ? "bg-slate-700" : "bg-gray-200",

    upcomingTag: isDark
      ? "bg-slate-800 text-slate-400 border-slate-700"
      : TAG_STYLES.upcoming,

    completedTag: isDark
      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
      : TAG_STYLES.completed,

    currentTag: isDark
      ? "bg-primary/15 text-primary border-primary/25"
      : TAG_STYLES.current,

    errorTag: isDark
      ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
      : TAG_STYLES.error,
  };

  const getNodeStyle = (state: StepState) => {
    if (state === "upcoming" && isDark) {
      return theme.upcomingNode;
    }

    return NODE_STYLES[state];
  };

  const getTagStyle = (state: StepState) => {
    switch (state) {
      case "completed":
        return theme.completedTag;
      case "current":
        return theme.currentTag;
      case "error":
        return theme.errorTag;
      default:
        return theme.upcomingTag;
    }
  };

  const getTitleStyle = (state: StepState) => {
    switch (state) {
      case "upcoming":
        return theme.upcomingTitle;
      case "error":
        return theme.errorTitle;
      default:
        return theme.normalTitle;
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      aria-label="Appointment progress roadmap"
      className={cn(
        "rounded-xl border p-5 shadow-xs transition-colors sm:p-6",
        theme.container,
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "mb-5 flex flex-col justify-between gap-2 border-b pb-5 sm:flex-row sm:items-center",
          theme.divider,
        )}
      >
        <div>
          <h2 className={cn("text-sm font-semibold", theme.heading)}>
            Appointment Tracking Roadmap
          </h2>

          <p className={cn("text-xs", theme.description)}>
            Real-time lifecycle from reservation to consultation completion
          </p>
        </div>

        <span
          className={cn(
            "self-start rounded-lg border px-3 py-1 text-xs font-medium sm:self-auto",
            theme.scheduledBadge,
          )}
        >
          Scheduled Date:{" "}
          <span className={cn("font-semibold", theme.scheduledDate)}>
            {formatAppointmentDate(appointment.date)}
          </span>
        </span>
      </div>

      {/* Desktop Horizontal Roadmap */}
      <div className="relative hidden grid-cols-4 gap-4 md:grid">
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
                    "absolute top-5 right-[-16px] left-10 h-0.5 rounded-full transition-colors",
                    connectorDone
                      ? "bg-emerald-500"
                      : connectorError
                        ? "bg-rose-400"
                        : theme.pendingConnector,
                  )}
                />
              )}

              <div
                className={cn(
                  "relative z-10 flex size-10 items-center justify-center rounded-full border-2 transition-all",
                  getNodeStyle(step.state),
                )}
              >
                {step.state === "completed" ? (
                  <Check size={17} strokeWidth={2.5} />
                ) : (
                  <Icon size={17} />
                )}
              </div>

              <div className="mt-3 space-y-1.5 pr-2">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={cn(
                      "text-xs font-semibold",
                      getTitleStyle(step.state),
                    )}
                  >
                    {step.title}
                  </p>

                  <span
                    className={cn(
                      "rounded border px-1.5 py-0.5 text-[10px] font-semibold",
                      getTagStyle(step.state),
                    )}
                  >
                    {step.statusTag}
                  </span>
                </div>

                <p className={cn("text-xs leading-snug", theme.subtitle)}>
                  {step.subtitle}
                </p>

                {step.timestamp && (
                  <p className={cn("text-[11px] font-medium", theme.timestamp)}>
                    {step.timestamp}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Vertical Roadmap */}
      <div className="space-y-0 md:hidden">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isLast = idx === steps.length - 1;

          return (
            <div key={step.id} className="relative flex gap-3.5 pb-6 last:pb-0">
              {!isLast && (
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute top-9 bottom-0 left-[18px] w-0.5",
                    step.state === "completed"
                      ? "bg-emerald-500"
                      : theme.pendingConnector,
                  )}
                />
              )}

              <div
                className={cn(
                  "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-2",
                  getNodeStyle(step.state),
                )}
              >
                {step.state === "completed" ? (
                  <Check size={15} strokeWidth={2.5} />
                ) : (
                  <Icon size={15} />
                )}
              </div>

              <div className="space-y-1 pt-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={cn(
                      "text-xs font-semibold",
                      getTitleStyle(step.state),
                    )}
                  >
                    {step.title}
                  </p>

                  <span
                    className={cn(
                      "rounded border px-1.5 py-0.5 text-[10px] font-semibold",
                      getTagStyle(step.state),
                    )}
                  >
                    {step.statusTag}
                  </span>
                </div>

                <p className={cn("text-xs", theme.subtitle)}>{step.subtitle}</p>

                {step.timestamp && (
                  <p className={cn("text-[11px]", theme.timestamp)}>
                    {step.timestamp}
                  </p>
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
