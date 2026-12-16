import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";
import type { DoctorConsultationPayload, DoctorPersonalPayload, DoctorProffesionalPayload } from "@/types/doctor/profile/profile.requests";
import type { ProfileAddressPayload } from "@/types/shared/common";

export const fetchDoctorProfile = async (userId: string) => {
  try {
    const res = await api.get(ENDPOINTS.DOCTOR.PROFILE(userId), {
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateDoctorProfessionalDetails = async (
  payload: DoctorProffesionalPayload,
) => {
  try {
    const { userId, ...data } = payload;
    const res = await api.put(
      ENDPOINTS.DOCTOR.PROFESSIONAL_DETAILS(userId),
      data,
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateDoctorConsultationDetails = async (
  payload: DoctorConsultationPayload,
) => {
  try {
    const { userId, ...data } = payload;

    const res = await api.put(
      ENDPOINTS.DOCTOR.CONSULTATION_DETAILS(userId),
      data,
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateDoctorPersonalDetails = async (
  payload: DoctorPersonalPayload,
) => {
  try {
    const res = await api.patch(
      ENDPOINTS.DOCTOR.UPDATE_PERSONAL_DETAILS,
      payload,
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateDoctorAddress = async (payload: ProfileAddressPayload) => {
  try {
    const { ownerId, ...data } = payload as ProfileAddressPayload;
    const res = await api.put(ENDPOINTS.DOCTOR.UPDATE_ADDRESS(ownerId), data, {
      authRole: ROLE_VALUES.lower.DOCTOR,
    });

    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateDoctorProfilePicture = async (payload: FormData) => {
  try {
    const res = await api.patch(
      ENDPOINTS.DOCTOR.UPDATE_PROFILE_PICTURE(),
      payload,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
