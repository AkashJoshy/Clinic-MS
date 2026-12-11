import { useState } from "react";
import { AlertTriangle, Ban, CheckCircle2, Loader2, XCircle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store";
import { useDoctorAppointmentActions } from "@/hooks/use-doctor-appointment-actions.hook";
import type { AppointmentStatus } from "@/types/patient-appointment.types";
import type { PaymentStatus } from "@/types/patient-payment.types";

type ActiveDialog = "confirm" | "reject" | "cancel" | null;

export interface DoctorAppointmentActionsProps {
  appointmentId: string | null;
  appointmentNumber: string;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus
  isDark: boolean;
  variant?: "card" | "detail";
  onActionSuccess?: () => void;
}

const DoctorAppointmentActions = ({
  appointmentId,
  appointmentNumber,
  status,
  paymentStatus,
  isDark,
  variant = "card",
  onActionSuccess,
}: DoctorAppointmentActionsProps) => {
  const doctor = useAuthStore((state) => state.users.doctor);
  const [activeDialog, setActiveDialog] = useState<ActiveDialog>(null);
  const [reason, setReason] = useState("");

  const {
    confirmAppointment,
    rejectAppointment,
    cancelAppointment,
    isConfirming,
    isRejecting,
    isCancelling,
    isMutating,
  } = useDoctorAppointmentActions({
    onSuccess: onActionSuccess,
  });

  if (!doctor || !appointmentId) {
    return null;
  }

  const canConfirm = status === "PENDING_CONFIRMATION" && paymentStatus === "PAID"
  const canReject = status === "PENDING_CONFIRMATION" && paymentStatus === "PAID";
  const canCancel = status === "CONFIRMED";

  if (!canConfirm && !canReject && !canCancel) {
    return null;
  }

  const closeDialog = () => {
    if (isMutating) return;
    setActiveDialog(null);
    setReason("");
  };

  const handleConfirmAction = async () => {
    await confirmAppointment(appointmentId);
    setActiveDialog(null);
  };

  const handleRejectAction = async () => {
    await rejectAppointment({
      appointmentId,
      reason: reason.trim() || undefined,
    });
    setActiveDialog(null);
    setReason("");
  };

  const handleCancelAction = async () => {
    await cancelAppointment({
      appointmentId,
      reason: reason.trim() || undefined,
    });
    setActiveDialog(null);
    setReason("");
  };

  const actionButtons = (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2",
        variant === "card" ? "justify-end" : "justify-start sm:justify-end",
      )}
    >
      {canConfirm && (
        <Button
          type="button"
          size="sm"
          disabled={isMutating}
          onClick={() => setActiveDialog("confirm")}
          className={cn(
            "h-8 cursor-pointer gap-1.5 rounded-lg px-3 text-xs font-medium text-white shadow-xs transition-colors",
            "bg-emerald-600 hover:bg-emerald-700",
          )}
        >
          {isConfirming ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <CheckCircle2 size={13} />
          )}
          Confirm
        </Button>
      )}

      {canReject && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isMutating}
          onClick={() => setActiveDialog("reject")}
          className={cn(
            "h-8 cursor-pointer gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors",
            isDark
              ? "border-amber-500/35 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 hover:text-amber-200"
              : "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100",
          )}
        >
          {isRejecting ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <Ban size={13} />
          )}
          Reject
        </Button>
      )}

      {canCancel && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isMutating}
          onClick={() => setActiveDialog("cancel")}
          className={cn(
            "h-8 cursor-pointer gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors",
            isDark
              ? "border-rose-500/35 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 hover:text-rose-200"
              : "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100",
          )}
        >
          {isCancelling ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <XCircle size={13} />
          )}
          Cancel Appointment
        </Button>
      )}
    </div>
  );

  return (
    <>
      {variant === "detail" ? (
        <section
          className={cn(
            "flex flex-col gap-3 rounded-xl border p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-5",
            isDark
              ? "border-slate-700/70 bg-[#111f2e]"
              : "border-gray-200/80 bg-white",
          )}
        >
          <div className="space-y-0.5">
            <h2
              className={cn(
                "text-sm font-semibold",
                isDark ? "text-slate-100" : "text-gray-900",
              )}
            >
              Doctor Actions
            </h2>
            <p
              className={cn(
                "text-xs",
                isDark ? "text-slate-400" : "text-gray-500",
              )}
            >
              {status === "PENDING_CONFIRMATION"
                ? "Review this pending booking and confirm or reject it."
                : "Cancel this confirmed appointment if you are unavailable."}
            </p>
          </div>
          {actionButtons}
        </section>
      ) : (
        <div
          className={cn(
            "mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 sm:mt-4 sm:pt-4",
            isDark ? "border-white/10" : "border-slate-100",
          )}
        >
          <span
            className={cn(
              "text-[11px] font-medium",
              isDark ? "text-slate-400" : "text-slate-500",
            )}
          >
            Quick Actions
          </span>
          {actionButtons}
        </div>
      )}

      {/* Confirm Appointment Dialog */}
      <AlertDialog
        open={activeDialog === "confirm"}
        onOpenChange={(open) => !open && closeDialog()}
      >
        <AlertDialogContent
          className={cn(
            "sm:max-w-md",
            isDark ? "border-slate-700 bg-[#111f2e] text-slate-100" : "",
          )}
        >
          <AlertDialogHeader>
            <div className="flex items-center gap-2.5">
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                  isDark
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-emerald-50 text-emerald-600",
                )}
              >
                <CheckCircle2 size={18} />
              </div>
              <div>
                <AlertDialogTitle className="text-base">
                  Confirm Appointment
                </AlertDialogTitle>
                <AlertDialogDescription
                  className={cn("text-xs", isDark ? "text-slate-400" : "")}
                >
                  Confirm booking #{appointmentNumber} for the patient?
                </AlertDialogDescription>
              </div>
            </div>
          </AlertDialogHeader>

          <AlertDialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isMutating}
              onClick={closeDialog}
              className={cn(
                "cursor-pointer",
                isDark
                  ? "border-slate-600 bg-slate-800/70 text-slate-200 hover:bg-slate-700"
                  : "",
              )}
            >
              Keep Pending
            </Button>
            <Button
              type="button"
              size="sm"
              disabled={isMutating}
              onClick={handleConfirmAction}
              className="cursor-pointer gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
            >
              {isConfirming && <Loader2 size={13} className="animate-spin" />}
              Confirm Appointment
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reject / Cancel Appointment Dialog */}
      <AlertDialog
        open={activeDialog === "reject" || activeDialog === "cancel"}
        onOpenChange={(open) => !open && closeDialog()}
      >
        <AlertDialogContent
          className={cn(
            "sm:max-w-md",
            isDark ? "border-slate-700 bg-[#111f2e] text-slate-100" : "",
          )}
        >
          <AlertDialogHeader>
            <div className="flex items-center gap-2.5">
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                  activeDialog === "reject"
                    ? isDark
                      ? "bg-amber-500/15 text-amber-400"
                      : "bg-amber-50 text-amber-600"
                    : isDark
                      ? "bg-rose-500/15 text-rose-400"
                      : "bg-rose-50 text-rose-600",
                )}
              >
                <AlertTriangle size={18} />
              </div>
              <div>
                <AlertDialogTitle className="text-base">
                  {activeDialog === "reject"
                    ? "Reject Appointment"
                    : "Cancel Appointment"}
                </AlertDialogTitle>
                <AlertDialogDescription
                  className={cn("text-xs", isDark ? "text-slate-400" : "")}
                >
                  {activeDialog === "reject"
                    ? `Are you sure you want to reject booking #${appointmentNumber}?`
                    : `Are you sure you want to cancel booking #${appointmentNumber}?`}
                </AlertDialogDescription>
              </div>
            </div>
          </AlertDialogHeader>

          <div className="space-y-2 py-2">
            <Label
              htmlFor="doctor-appointment-reason"
              className={cn(
                "text-xs",
                isDark ? "text-slate-300" : "text-gray-700",
              )}
            >
              {activeDialog === "reject"
                ? "Rejection Reason (optional)"
                : "Cancellation Reason (optional)"}
            </Label>
            <textarea
              id="doctor-appointment-reason"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={
                activeDialog === "reject"
                  ? "Provide a reason for rejecting this appointment..."
                  : "Provide a reason for cancelling this appointment..."
              }
              className={cn(
                "w-full resize-none rounded-lg border px-3 py-2 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-primary/15",
                isDark
                  ? "border-slate-700 bg-slate-900/60 text-slate-100 placeholder:text-slate-500"
                  : "border-gray-200 bg-white text-gray-900 placeholder:text-gray-400",
              )}
            />
          </div>

          <AlertDialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isMutating}
              onClick={closeDialog}
              className={cn(
                "cursor-pointer",
                isDark
                  ? "border-slate-600 bg-slate-800/70 text-slate-200 hover:bg-slate-700"
                  : "",
              )}
            >
              Keep Appointment
            </Button>
            <Button
              type="button"
              size="sm"
              disabled={isMutating}
              onClick={
                activeDialog === "reject"
                  ? handleRejectAction
                  : handleCancelAction
              }
              className={cn(
                "cursor-pointer gap-1.5 text-white",
                activeDialog === "reject"
                  ? "bg-amber-600 hover:bg-amber-700"
                  : "bg-rose-600 hover:bg-rose-700",
              )}
            >
              {(isRejecting || isCancelling) && (
                <Loader2 size={13} className="animate-spin" />
              )}
              {activeDialog === "reject"
                ? "Confirm Rejection"
                : "Confirm Cancellation"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default DoctorAppointmentActions;
