import type { DoctorAppointmentFilterStatus } from "./appointment.types";

export interface GetDoctorAppointmentsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: DoctorAppointmentFilterStatus;
}

export interface AppointmentActionPayload {
  appointmentId: string;
  reason?: string;
}
