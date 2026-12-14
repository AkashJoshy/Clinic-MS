
import api from "../api/interceptors";
import { ENDPOINTS } from "./endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import type { GetPatientDoctorsQueryParams } from "@/types/patient/doctor.types";
import type { CreateAppointmentPaymentOrderDto, GetPatientAppointmentsQueryParams, ReserveAppointmentTokenDto, VerifyAppointmentPaymentDto } from "@/types/patient/patient-appointment.types";

import type { GetPatientPaymentsQueryParams } from "@/types/patient/patient-payment.types";
import type { EmergencyContactDetails, PersonalProfile, ProfileAddress, ProfileDto } from "@/types/patient/patient.types";
import type { ServiceMode } from "@/types/shared/common.types";

export const fetchPatientProfiles = async (userId: string) => {
  try {
    const res = await api.get(ENDPOINTS.PATIENT.PROFILES(userId), {
      authRole: "patient",
    });
    return res.data;
  } catch (error: any) {
    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};

export const updatePatientProfile = async (personalData: PersonalProfile) => {
  try {
    const { id, ...data } = personalData;
    const res = await api.patch(ENDPOINTS.PATIENT.UPDATE_PROFILE(id), data, {
      authRole: ROLE_VALUES.lower.PATIENT,
    });
    return res.data;
  } catch (error: any) {
    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};

export const updatePatientProfilePicture = async (personalData: FormData) => {
  try {
    const res = await api.patch(
      ENDPOINTS.PATIENT.UPDATE_PROFILE_PICTURE(),
      personalData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        authRole: ROLE_VALUES.lower.PATIENT,
      },
    );
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};

export const updateAddressProfile = async (addressData: ProfileAddress) => {
  try {
    const { ownerId, ...data } = addressData as ProfileAddress;
    const res = await api.patch(
      ENDPOINTS.PATIENT.UPDATE_ADDRESS(ownerId),
      data,
      {
        authRole: ROLE_VALUES.lower.PATIENT,
      },
    );
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message: error.message || "Network Error",
    };
  }
};

export const updateEmergencyContact = async (
  emergencyData: EmergencyContactDetails,
) => {
  try {
    const { id, ...data } = emergencyData as EmergencyContactDetails;
    const res = await api.patch(
      ENDPOINTS.PATIENT.UPDATE_EMERGENCY_CONTACT(id),
      data,
      {
        authRole: ROLE_VALUES.lower.PATIENT,
      },
    );
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message: error.message || "Network Error",
    };
  }
};

export const createPatientProfile = async (profileData: ProfileDto) => {
  try {
    const res = await api.post(ENDPOINTS.PATIENT.CREATE_PROFILE, profileData, {
      authRole: ROLE_VALUES.lower.PATIENT,
    });
    return res.data;
  } catch (error: any) {
    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};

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
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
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
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};

export const createAppointmentPaymentOrder = async (
  data: CreateAppointmentPaymentOrderDto,
) => {
  try {
    const res = await api.post(
      ENDPOINTS.PATIENT.CREATE_APPOINTMENT_ORDER,
      data,
      {
        authRole: "patient",
      },
    );
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: error.message || "Network Error",
    };
  }
};

export const verifyAppointmentPayment = async (
  data: VerifyAppointmentPaymentDto,
) => {
  try {
    const res = await api.post(
      ENDPOINTS.PATIENT.VERIFY_APPOINTMENT_PAYMENT,
      data,
      {
        authRole: "patient",
      },
    );
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: error.message || "Network Error",
    };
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
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};

export const fetchDoctorClinicAvailability = async ({
  doctorClinicId,
  mode,
}: {
  doctorClinicId: string;
  mode?: string;
}) => {
  try {
    const res = await api.get(
      ENDPOINTS.PATIENT.DOCTOR_CLINIC_AVAILABILITY(doctorClinicId, mode),
      {
        authRole: "patient",
      },
    );
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};

export const fetchDoctorClinicAvailabilityByDate = async ({
  doctorClinicId,
  date,
  mode,
}: {
  doctorClinicId: string;
  date: string;
  mode: ServiceMode;
}) => {
  try {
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
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};

export const reserveAppointmentToken = async (
  data: ReserveAppointmentTokenDto,
) => {
  try {
    const res = await api.post(ENDPOINTS.PATIENT.RESERVE_TOKEN, data, {
      authRole: "patient",
    });
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};

export const createAppointment = async (data: any) => {
  try {
    const res = await api.post(ENDPOINTS.PATIENT.CREATE_APPOINTMENT, data, {
      authRole: "patient",
    });
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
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
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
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
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};

export const fetchPatientPayments = async (
  params: GetPatientPaymentsQueryParams,
) => {
  try {
    const res = await api.get(ENDPOINTS.PATIENT.PAYMENTS, {
      params,
      authRole: "patient",
    });
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message:
        error.response?.data?.message || error.message || "Network Error",
    };
  }
};
