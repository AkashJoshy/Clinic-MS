import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { handleServiceError } from "../service-error-handler";
import type {
  CreateAppointmentPaymentOrderPayload,
  GetPatientAppointmentsQueryParams,
  ReserveAppointmentTokenPayload,
  VerifyAppointmentPaymentPayload,
} from "@/types/patient/appointment/patient-appointment.requests";

export const createAppointmentPaymentOrder = async (
  payload: CreateAppointmentPaymentOrderPayload,
) => {
  try {
    const res = await api.post(
      ENDPOINTS.PATIENT.CREATE_APPOINTMENT_ORDER,
      payload,
      {
        authRole: "patient",
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const verifyAppointmentPayment = async (
  payload: VerifyAppointmentPaymentPayload,
) => {
  try {
    const res = await api.post(
      ENDPOINTS.PATIENT.VERIFY_APPOINTMENT_PAYMENT,
      payload,
      {
        authRole: "patient",
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const reserveAppointmentToken = async (
  payload: ReserveAppointmentTokenPayload,
) => {
  try {
    const res = await api.post(ENDPOINTS.PATIENT.RESERVE_TOKEN, payload, {
      authRole: "patient",
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const createAppointment = async (payload: any) => {
  try {
    console.log(`Create Appointment: `);
    console.log(payload);
    const res = await api.post(ENDPOINTS.PATIENT.CREATE_APPOINTMENT, payload, {
      authRole: "patient",
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const fetchPatientAppointments = async (
  params: GetPatientAppointmentsQueryParams,
) => {
  try {
    const res = await api.get(ENDPOINTS.PATIENT.APPOINTMENTS, {
      params,
      authRole: "patient",
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const fetchPatientAppointmentById = async (appointmentId: string) => {
  try {
    const res = await api.get(
      ENDPOINTS.PATIENT.APPOINTMENT_DETAILS(appointmentId),
      {
        authRole: "patient",
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
