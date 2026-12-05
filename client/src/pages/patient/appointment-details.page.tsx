import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppointmentDetails } from "@/hooks/use-appointment-details.hook";
import AppointmentHeaderBanner from "@/components/shared/patient/appointment-details/appointment-header-banner.shared";
import AppointmentRoadmap from "@/components/shared/patient/appointment-details/appointment-roadmap.shared";
import AppointmentSchedulePatientCard from "@/components/shared/patient/appointment-details/appointment-schedule-patient-card.shared";
import AppointmentPatientCard from "@/components/shared/patient/appointment-details/appointment-patient-card.shared";
import AppointmentActivityLog from "@/components/shared/patient/appointment-details/appointment-activity-log.shared";
import AppointmentDoctorClinicCard from "@/components/shared/patient/appointment-details/appointment-doctor-clinic-card.shared";
import AppointmentPaymentCard from "@/components/shared/patient/appointment-details/appointment-payment-card.shared";
import AppointmentSupportCard from "@/components/shared/patient/appointment-details/appointment-support-card.shared";
import AppointmentCancelDialog from "@/components/shared/patient/appointment-details/appointment-cancel-dialog.shared";
import AppointmentDetailsSkeleton from "@/components/shared/patient/appointment-details/appointment-details-skeleton.shared";
import AppointmentJoinMeetCard from "@/components/shared/patient/appointment-details/appointment-join-meet-card.shared";

const AppointmentDetailsPage = () => {
  const { appointmentId } = useParams<{ appointmentId: string }>();
  const navigate = useNavigate();
  const { appointment, isLoading, error, refetch } =
    useAppointmentDetails(appointmentId);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);

  if (!appointment) {
    return;
  }

  const appointmentTimestamp = new Date(appointment.date).getTime();
  const isAppointmentUpcoming = appointmentTimestamp > Date.now();

  const isOnlineMeetAvailable =
    appointment.status === "CONFIRMED" &&
    appointment.mode === "ONLINE" &&
    isAppointmentUpcoming;

  const handleReschedule = () => {
    if (!appointment?.doctorId) {
      toast.error("Doctor details unavailable for rescheduling");
      return;
    }
    navigate(`/patient/book-appointment/${appointment.doctorId}`);
  };

  const handleConfirmCancel = (reason: string) => {
    toast.success(
      reason
        ? `Cancellation requested (${reason})`
        : "Cancellation request submitted",
    );
  };

  return (
    <div className="min-h-screen bg-gray-50/60 font-sans ">
      <div className="space-y-6 bg-white p-6 border border-gray-200 shadow-sm">
        {isLoading ? (
          <div className="bg-white p-6 rounded-xl border border-gray-200/80 shadow-xs">
            <AppointmentDetailsSkeleton />
          </div>
        ) : error || !appointment ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-xl border border-dashed border-gray-200 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center mb-4">
              <AlertTriangle size={22} className="text-rose-500" />
            </div>
            <h2 className="text-base font-semibold text-gray-900 mb-1">
              Unable to load appointment
            </h2>
            <p className="text-sm text-gray-500 mb-5 max-w-sm">
              {error || "The requested appointment could not be found."}
            </p>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/patient/my-appointments")}
                className="gap-1.5 cursor-pointer"
              >
                <ArrowLeft size={14} />
                Back to My Appointments
              </Button>
              <Button size="sm" onClick={refetch} className="cursor-pointer">
                Try Again
              </Button>
            </div>
          </div>
        ) : (
          <>
            <AppointmentHeaderBanner
              appointment={appointment}
              onReschedule={handleReschedule}
              onCancelClick={() => setCancelDialogOpen(true)}
            />

            {isOnlineMeetAvailable && (
              <AppointmentJoinMeetCard appointment={appointment} />
            )}

            <AppointmentRoadmap appointment={appointment} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2 space-y-6">
                <AppointmentSchedulePatientCard appointment={appointment} />
                <AppointmentPatientCard appointment={appointment} />
                <AppointmentActivityLog appointment={appointment} />
              </div>

              <div className="space-y-6">
                <AppointmentDoctorClinicCard appointment={appointment} />
                <AppointmentPaymentCard appointment={appointment} />
                <AppointmentSupportCard />
              </div>
            </div>

            <AppointmentCancelDialog
              open={cancelDialogOpen}
              onOpenChange={setCancelDialogOpen}
              appointmentNumber={appointment.appointmentNumber}
              onConfirmCancel={handleConfirmCancel}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default AppointmentDetailsPage;