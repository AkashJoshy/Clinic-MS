import type {
  DoctorClinicAvailabilityByDatePayload,
  DoctorClinicAvailabilityPayload,
  GetPatientDoctorsQueryParams,
} from "@/types/patient/doctor/doctor.requests";
import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { handleServiceError } from "../service-error-handler";

export const fetchDoctors = async (params?: GetPatientDoctorsQueryParams) => {
  try {
    const res = await api.get(ENDPOINTS.PATIENT.DOCTORS, {
      params,
      paramsSerializer: {
        indexes: null,
      },
      authRole: "patient",
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const fetchDoctorById = async (doctorId: string) => {
  try {
    const res = await api.get(
      ENDPOINTS.PATIENT.DOCTOR_BOOOKING_INFO(doctorId),
      {
        authRole: "patient",
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const fetchDoctorClinicBookingOptions = async (
  doctorClinicId: string,
) => {
  try {
    const res = await api.get(
      ENDPOINTS.PATIENT.DOCTOR_CLINIC_BOOKING_OPTIONS(doctorClinicId),
      {
        authRole: "patient",
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const fetchDoctorClinicAvailability = async (
  payload: DoctorClinicAvailabilityPayload,
) => {
  try {
    const { doctorClinicId, mode } = payload;
    const res = await api.get(
      ENDPOINTS.PATIENT.DOCTOR_CLINIC_AVAILABILITY(doctorClinicId, mode),
      {
        authRole: "patient",
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const fetchDoctorClinicAvailabilityByDate = async (
  payload: DoctorClinicAvailabilityByDatePayload,
) => {
  try {
    const { date, doctorClinicId, mode } = payload;
    const res = await api.get(
      ENDPOINTS.PATIENT.DOCTOR_CLINIC_AVAILABILITY_BY_DATE(
        doctorClinicId,
        date,
        mode,
      ),
      {
        authRole: "patient",
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
