import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  cancelDoctorAppointment,
  confirmDoctorAppointment,
  rejectDoctorAppointment,
} from "@/services/doctor.service";

interface AppointmentReasonPayload {
  appointmentId: string;
  reason?: string;
}

interface UseDoctorAppointmentActionsOptions {
  onSuccess?: () => void;
}

export function useDoctorAppointmentActions(
  options?: UseDoctorAppointmentActionsOptions,
) {
  const queryClient = useQueryClient();

  const handleSuccess = (defaultMessage: string, res: any) => {
    toast.success(res?.message || defaultMessage);
    queryClient.invalidateQueries({ queryKey: ["doctor-appointments"] });
    options?.onSuccess?.();
  };

  const handleError = (defaultMessage: string, error: any) => {
    toast.error(error?.message || defaultMessage);
  };

  const confirmMutation = useMutation({
    mutationFn: (appointmentId: string) =>
      confirmDoctorAppointment(appointmentId),
    onSuccess: (res) => handleSuccess("Appointment confirmed", res),
    onError: (err) => handleError("Failed to confirm appointment", err),
  });

  const rejectMutation = useMutation({
    mutationFn: ({ appointmentId, reason }: AppointmentReasonPayload) =>
      rejectDoctorAppointment(appointmentId, reason),
    onSuccess: (res) => handleSuccess("Appointment rejected", res),
    onError: (err) => handleError("Failed to reject appointment", err),
  });

  const cancelMutation = useMutation({
    mutationFn: ({ appointmentId, reason }: AppointmentReasonPayload) =>
      cancelDoctorAppointment(appointmentId, reason),
    onSuccess: (res) => handleSuccess("Appointment cancelled", res),
    onError: (err) => handleError("Failed to cancel appointment", err),
  });

  return {
    confirmAppointment: confirmMutation.mutateAsync,
    rejectAppointment: rejectMutation.mutateAsync,
    cancelAppointment: cancelMutation.mutateAsync,
    isConfirming: confirmMutation.isPending,
    isRejecting: rejectMutation.isPending,
    isCancelling: cancelMutation.isPending,
    isMutating:
      confirmMutation.isPending ||
      rejectMutation.isPending ||
      cancelMutation.isPending,
  };
}
