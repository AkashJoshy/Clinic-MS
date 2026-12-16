import { fetchDoctorAppointmentById } from "@/services/doctor";
import type { PatientAppointmentDetails } from "@/types/patient/appointment/patient-appointment.types";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

export function useDoctorAppointmentDetails(appointmentId?: string) {
  const [appointment, setAppointment] =
    useState<PatientAppointmentDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAppointment = useCallback(async () => {
    if (!appointmentId) {
      setError("Appointment ID is missing");
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const res = await fetchDoctorAppointmentById(appointmentId);
      if (res?.success && res?.data) {
        setAppointment(res.data);
      } else {
        const msg = res?.message || "Appointment not found";
        setError(msg);
        setAppointment(null);
      }
    } catch (err: any) {
      const msg = err?.message || "Failed to load appointment details";
      setError(msg);
      setAppointment(null);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  }, [appointmentId]);

  useEffect(() => {
    loadAppointment();
  }, [loadAppointment]);

  return {
    appointment,
    isLoading,
    error,
    refetch: loadAppointment,
  };
}
