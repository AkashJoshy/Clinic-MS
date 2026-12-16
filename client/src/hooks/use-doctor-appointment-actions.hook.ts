import { cancelDoctorAppointment, confirmDoctorAppointment, rejectDoctorAppointment } from "@/services/doctor";
import type { AppointmentActionPayload } from "@/types/doctor/appointment/appointment.requests";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";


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
    mutationFn: ({ appointmentId, reason }: AppointmentActionPayload) =>
      rejectDoctorAppointment({appointmentId, reason}),
    onSuccess: (res) => handleSuccess("Appointment rejected", res),
    onError: (err) => handleError("Failed to reject appointment", err),
  });

  const cancelMutation = useMutation({
    mutationFn: ({ appointmentId, reason }: AppointmentActionPayload) =>
      cancelDoctorAppointment({appointmentId, reason}),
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
