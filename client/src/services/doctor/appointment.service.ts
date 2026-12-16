import type {
  AppointmentActionPayload,
  GetDoctorAppointmentsQueryParams,
} from "@/types/doctor/appointment/appointment.requests";
import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";

export const fetchDoctorAppointments = async (
  params: GetDoctorAppointmentsQueryParams,
) => {
  try {
    const res = await api.get(ENDPOINTS.DOCTOR.APPOINTMENTS, {
      params,
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const fetchDoctorAppointmentById = async (appointmentId: string) => {
  try {
    const res = await api.get(
      ENDPOINTS.DOCTOR.APPOINTMENT_DETAILS(appointmentId),
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const confirmDoctorAppointment = async (appointmentId: string) => {
  try {
    const res = await api.patch(
      ENDPOINTS.DOCTOR.CONFIRM_APPOINTMENT(appointmentId),
      {},
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const rejectDoctorAppointment = async (
  payload: AppointmentActionPayload,
) => {
  try {
    const { appointmentId, reason } = payload;
    const res = await api.patch(
      ENDPOINTS.DOCTOR.REJECT_APPOINTMENT(appointmentId),
      reason ? { reason } : {},
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const cancelDoctorAppointment = async (
  payload: AppointmentActionPayload,
) => {
  try {
    const { appointmentId, reason } = payload;
    const res = await api.patch(
      ENDPOINTS.DOCTOR.CANCEL_APPOINTMENT(appointmentId),
      reason ? { reason } : {},
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
