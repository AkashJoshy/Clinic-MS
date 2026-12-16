import { motion } from "framer-motion";
import {
  AlertCircle,
  Building2,
  Calendar,
  CreditCard,
  FileText,
  Hash,
  User,
  Video,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDate } from "@/helpers/wallet.helper";
import { formatCurrency } from "@/components/shared/patient/appointment-details/appointment-details.utils";
import {
  DOCTOR_APPOINTMENT_STATUS_STYLES,
  DOCTOR_PAYMENT_STATUS_STYLES,
} from "./appointment-status.constants";
import DoctorAppointmentActions from "./doctor-appointment-actions.shared";
import type { DoctorAppointmentCardProps } from "@/types/doctor/appointment/appointment.types";

function getInitials(name?: string) {
  if (!name) return "PT";

  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const DoctorAppointmentCard = ({
  appointment,
  isDark,
  index = 0,
}: DoctorAppointmentCardProps) => {
  const statusStyle =
    DOCTOR_APPOINTMENT_STATUS_STYLES[appointment.status] ??
    DOCTOR_APPOINTMENT_STATUS_STYLES.PENDING;

  const paymentStyle =
    DOCTOR_PAYMENT_STATUS_STYLES[appointment.paymentStatus] ??
    DOCTOR_PAYMENT_STATUS_STYLES.PENDING;

  const patientName = appointment.patientName ?? "Patient";

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: index * 0.04 }}
      className={cn(
        "group overflow-hidden rounded-xl border p-4 shadow-xs transition-all duration-200 sm:rounded-2xl sm:p-5 lg:p-6",
        isDark
          ? "border-white/10 bg-white/[0.03] hover:border-primary/35 hover:bg-white/[0.05]"
          : "border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-md",
      )}
    >
      <Link
        to={appointment.id ? `/doctor/appointments/${appointment.id}` : "#"}
        className="block rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2.5 border-b pb-3.5 sm:gap-3 sm:pb-4",
            isDark ? "border-white/10" : "border-slate-100",
          )}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex max-w-full items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold sm:px-2.5 sm:text-xs",
                isDark
                  ? "bg-white/10 text-slate-200"
                  : "bg-slate-100 text-slate-800",
              )}
            >
              <Hash
                size={12}
                className={cn(
                  "shrink-0",
                  isDark ? "text-slate-400" : "text-slate-500",
                )}
              />
              <span className="truncate">{appointment.appointmentNumber}</span>
            </span>

            <span className="inline-flex items-center gap-1 rounded-md bg-primary/15 px-2 py-1 text-[11px] font-semibold text-primary sm:px-2.5 sm:text-xs">
              Token #{appointment.tokenNumber}
            </span>
          </div>

          <Badge
            variant="outline"
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium sm:text-xs",
              isDark ? statusStyle.darkBadge : statusStyle.lightBadge,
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

        <div className="flex flex-col gap-4 py-4 sm:gap-5 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-start gap-3 sm:gap-4">
            {appointment.patientProfilePicture ? (
              <img
                src={appointment.patientProfilePicture}
                alt={patientName}
                className={cn(
                  "size-12 shrink-0 rounded-xl border object-cover object-top sm:size-16",
                  isDark
                    ? "border-white/10 bg-white/5"
                    : "border-slate-100 bg-slate-100",
                )}
              />
            ) : (
              <div
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-xl border text-sm font-bold sm:size-16 sm:text-base",
                  isDark
                    ? "border-primary/25 bg-primary/15 text-primary"
                    : "border-primary/20 bg-primary/10 text-primary",
                )}
              >
                {getInitials(patientName)}
              </div>
            )}

            <div className="min-w-0 flex-1 space-y-1.5 sm:space-y-2">
              <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
                <h3
                  className={cn(
                    "min-w-0 max-w-full truncate text-sm font-semibold sm:text-base",
                    isDark ? "text-white" : "text-slate-900",
                  )}
                >
                  {patientName}
                </h3>

                {appointment.patientNumber && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary sm:text-xs">
                    <User size={11} className="shrink-0" />
                    <span>{appointment.patientNumber}</span>
                  </span>
                )}

                {appointment.patientGender && (
                  <span
                    className={cn(
                      "inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium sm:text-xs",
                      isDark
                        ? "bg-white/5 text-slate-300"
                        : "bg-slate-100 text-slate-600",
                    )}
                  >
                    {appointment.patientGender}
                  </span>
                )}
              </div>

              {appointment.clinicName && (
                <p
                  className={cn(
                    "flex min-w-0 items-center gap-1.5 text-xs sm:text-sm",
                    isDark ? "text-slate-400" : "text-slate-500",
                  )}
                >
                  <Building2
                    size={13}
                    className={cn(
                      "shrink-0",
                      isDark ? "text-slate-500" : "text-slate-400",
                    )}
                  />
                  <span className="truncate">{appointment.clinicName}</span>
                </p>
              )}

              <div
                className={cn(
                  "flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 text-[11px] sm:gap-x-4 sm:text-xs",
                  isDark ? "text-slate-300" : "text-slate-600",
                )}
              >
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 font-medium",
                    isDark ? "text-slate-200" : "text-slate-700",
                  )}
                >
                  <Calendar size={13} className="shrink-0 text-primary" />
                  {formatDate(appointment.date)}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  {appointment.mode === "ONLINE" ? (
                    <>
                      <Video size={13} className="shrink-0 text-primary" />
                      <span>Online Consultation</span>
                    </>
                  ) : (
                    <>
                      <Building2 size={13} className="shrink-0 text-primary" />
                      <span>In-Clinic Visit</span>
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>

          <div
            className={cn(
              "flex min-w-0 flex-col items-start gap-2.5 rounded-xl border p-3 sm:p-3.5 lg:items-end lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0",
              isDark
                ? "border-white/10 bg-white/[0.02]"
                : "border-slate-100 bg-slate-50/70",
            )}
          >
            <div className="min-w-0 lg:text-right">
              <p
                className={cn(
                  "text-[10px] font-medium uppercase tracking-wider sm:text-[11px]",
                  isDark ? "text-slate-400" : "text-slate-400",
                )}
              >
                Consultation Fee
              </p>
              <p
                className={cn(
                  "mt-0.5 text-base font-bold tabular-nums sm:text-lg",
                  isDark ? "text-white" : "text-slate-900",
                )}
              >
                {formatCurrency(
                  appointment.consultationFee,
                  appointment.currency,
                )}
              </p>
            </div>

            <div className="flex w-full min-w-0 flex-wrap items-center justify-start gap-1.5 lg:justify-end">
              <Badge
                variant="outline"
                className={cn(
                  "shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-medium sm:text-[11px]",
                  isDark ? paymentStyle.darkClass : paymentStyle.lightClass,
                )}
              >
                {paymentStyle.label}
              </Badge>

              <span
                className={cn(
                  "inline-flex min-w-0 max-w-full items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] sm:text-[11px]",
                  isDark
                    ? "border-white/10 bg-white/5 text-slate-300"
                    : "border-slate-200/80 bg-white text-slate-500 lg:bg-slate-50",
                )}
              >
                <CreditCard
                  size={11}
                  className={cn(
                    "shrink-0",
                    isDark ? "text-slate-400" : "text-slate-400",
                  )}
                />
                <span className="truncate">{appointment.paymentSource}</span>
              </span>
            </div>
          </div>
        </div>

        {(appointment.reason || appointment.cancellationReason) && (
          <div
            className={cn(
              "space-y-2 border-t pt-3.5 text-xs sm:pt-4",
              isDark ? "border-white/10" : "border-slate-100",
            )}
          >
            {appointment.reason && (
              <p
                className={cn(
                  "flex items-start gap-2",
                  isDark ? "text-slate-300" : "text-slate-600",
                )}
              >
                <FileText
                  size={13}
                  className={cn(
                    "mt-0.5 shrink-0",
                    isDark ? "text-slate-400" : "text-slate-400",
                  )}
                />
                <span className="min-w-0 break-words">
                  <span
                    className={cn(
                      "font-medium",
                      isDark ? "text-slate-200" : "text-slate-700",
                    )}
                  >
                    Reason:{" "}
                  </span>
                  {appointment.reason}
                </span>
              </p>
            )}

            {appointment.cancellationReason && (
              <p
                className={cn(
                  "flex items-start gap-2",
                  isDark ? "text-rose-400" : "text-rose-600",
                )}
              >
                <AlertCircle size={13} className="mt-0.5 shrink-0" />
                <span className="min-w-0 break-words">
                  <span className="font-medium">Cancellation reason: </span>
                  {appointment.cancellationReason}
                </span>
              </p>
            )}
          </div>
        )}
      </Link>

      <DoctorAppointmentActions
        appointmentId={appointment.id}
        appointmentNumber={appointment.appointmentNumber}
        status={appointment.status}
        paymentStatus={appointment.paymentStatus}
        isDark={isDark}
        variant="card"
      />
    </motion.article>
  );
};

export default DoctorAppointmentCard;
