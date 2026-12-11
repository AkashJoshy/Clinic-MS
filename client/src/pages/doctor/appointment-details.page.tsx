import { useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDoctorAppointmentDetails } from "@/hooks/use-doctor-appointment-details.hook";
import DoctorAppointmentHeaderBanner from "@/components/shared/doctor/appointments/doctor-appointment-header-banner.shared";
import DoctorAppointmentActions from "@/components/shared/doctor/appointments/doctor-appointment-actions.shared";
import AppointmentRoadmap from "@/components/shared/patient/appointment-details/appointment-roadmap.shared";
import AppointmentSchedulePatientCard from "@/components/shared/patient/appointment-details/appointment-schedule-patient-card.shared";
import AppointmentPatientCard from "@/components/shared/patient/appointment-details/appointment-patient-card.shared";
import AppointmentActivityLog from "@/components/shared/patient/appointment-details/appointment-activity-log.shared";
import AppointmentDoctorClinicCard from "@/components/shared/patient/appointment-details/appointment-doctor-clinic-card.shared";
import AppointmentPaymentCard from "@/components/shared/patient/appointment-details/appointment-payment-card.shared";
import AppointmentSupportCard from "@/components/shared/patient/appointment-details/appointment-support-card.shared";
import AppointmentDetailsSkeleton from "@/components/shared/patient/appointment-details/appointment-details-skeleton.shared";
import AppointmentJoinMeetCard from "@/components/shared/patient/appointment-details/appointment-join-meet-card.shared";
import { useAuthStore } from "@/store";
import { cn } from "@/lib/utils";

const DoctorAppointmentDetailsPage = () => {
  const doctor = useAuthStore((state) => state.users.doctor);
  const isDark = doctor?.theme === "DARK";

  const { appointmentId } = useParams<{ appointmentId: string }>();
  const navigate = useNavigate();

  const { appointment, isLoading, error, refetch } =
    useDoctorAppointmentDetails(appointmentId);

  const appointmentTimestamp = appointment?.date
    ? new Date(appointment.date).getTime()
    : 0;

  const isAppointmentUpcoming = appointmentTimestamp > Date.now();

  const isOnlineMeetAvailable =
    appointment?.status === "CONFIRMED" &&
    appointment?.mode === "ONLINE" &&
    isAppointmentUpcoming;

  const theme = {
    container: isDark
      ? "border-white/10 bg-white/[0.02]"
      : "border-slate-200 bg-slate-50",

    // content: isDark
    //   ? "border-slate-700/70 bg-[#0d1a27]"
    //   : "border-gray-200 bg-white",

    skeleton: isDark
      ? "border-slate-700/70 bg-[#111f2e]"
      : "border-gray-200/80 bg-white",

    errorCard: isDark
      ? "border-slate-700/70 bg-[#111f2e]"
      : "border-gray-200 bg-white",

    errorIcon: isDark ? "bg-rose-500/10" : "bg-rose-50",

    errorTitle: isDark ? "text-slate-100" : "text-gray-900",
    errorDescription: isDark ? "text-slate-400" : "text-gray-500",

    backButton: isDark
      ? "border-slate-600 bg-slate-800/60 text-slate-200 hover:bg-slate-700 hover:text-white"
      : "",
  };

  return (
    <div
      className={cn(
        "relative min-h-full space-y-6 border p-4 shadow-2xs sm:p-6 lg:p-8",
        theme.container,
      )}
    >
      <div className="space-y-6">
        {isLoading ? (
          <div
            className={cn("rounded-xl border p-6 shadow-xs", theme.skeleton)}
          >
            <AppointmentDetailsSkeleton isDark={isDark} />
          </div>
        ) : error || !appointment ? (
          <div
            className={cn(
              "flex flex-col items-center justify-center rounded-xl border border-dashed py-20 text-center shadow-xs",
              theme.errorCard,
            )}
          >
            <div
              className={cn(
                "mb-4 flex h-12 w-12 items-center justify-center rounded-full",
                theme.errorIcon,
              )}
            >
              <AlertTriangle size={22} className="text-rose-500" />
            </div>

            <h2
              className={cn("mb-1 text-base font-semibold", theme.errorTitle)}
            >
              Unable to load appointment
            </h2>

            <p className={cn("mb-5 max-w-sm text-sm", theme.errorDescription)}>
              {error || "The requested appointment could not be found."}
            </p>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/doctor/appointments")}
                className={cn("cursor-pointer gap-1.5", theme.backButton)}
              >
                <ArrowLeft size={14} />
                Back to Appointments
              </Button>

              <Button size="sm" onClick={refetch} className="cursor-pointer">
                Try Again
              </Button>
            </div>
          </div>
        ) : (
          <>
            <DoctorAppointmentHeaderBanner
              appointment={appointment}
              isDark={isDark}
            />

            <DoctorAppointmentActions
              appointmentId={appointment.id}
              appointmentNumber={appointment.appointmentNumber}
              status={appointment.status}
              paymentStatus={appointment.paymentStatus}
              isDark={isDark}
              variant="detail"
              onActionSuccess={refetch}
            />

            {isOnlineMeetAvailable && (
              <AppointmentJoinMeetCard
                appointment={appointment}
                isDark={isDark}
              />
            )}

            <AppointmentRoadmap appointment={appointment} isDark={isDark} />

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                <AppointmentSchedulePatientCard
                  appointment={appointment}
                  isDark={isDark}
                />

                <AppointmentPatientCard
                  appointment={appointment}
                  isDark={isDark}
                />

                <AppointmentActivityLog
                  appointment={appointment}
                  isDark={isDark}
                />
              </div>

              <div className="space-y-6">
                <AppointmentDoctorClinicCard
                  appointment={appointment}
                  isDark={isDark}
                />

                <AppointmentPaymentCard
                  appointment={appointment}
                  isDark={isDark}
                />

                <AppointmentSupportCard isDark={isDark} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DoctorAppointmentDetailsPage;
