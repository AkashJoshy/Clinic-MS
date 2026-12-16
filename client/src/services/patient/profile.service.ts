import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";
import type {
  EmergencyContactPayload,
  PatientProfilePayload,
  PersonalProfilePayload,
} from "@/types/patient/profile/profile.requests";
import type { ProfileAddressPayload } from "@/types/shared/common";

export const fetchPatientProfiles = async (userId: string) => {
  try {
    const res = await api.get(ENDPOINTS.PATIENT.PROFILES(userId), {
      authRole: "patient",
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updatePatientProfile = async (payload: PersonalProfilePayload) => {
  try {
    const { id, ...data } = payload;
    const res = await api.patch(ENDPOINTS.PATIENT.UPDATE_PROFILE(id), data, {
      authRole: ROLE_VALUES.lower.PATIENT,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updatePatientProfilePicture = async (payload: FormData) => {
  try {
    const res = await api.patch(
      ENDPOINTS.PATIENT.UPDATE_PROFILE_PICTURE(),
      payload,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        authRole: ROLE_VALUES.lower.PATIENT,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateAddressProfile = async (payload: ProfileAddressPayload) => {
  try {
    const { ownerId, ...data } = payload as ProfileAddressPayload;
    const res = await api.patch(
      ENDPOINTS.PATIENT.UPDATE_ADDRESS(ownerId),
      data,
      {
        authRole: ROLE_VALUES.lower.PATIENT,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateEmergencyContact = async (
  payload: EmergencyContactPayload,
) => {
  try {
    const { id, ...data } = payload as EmergencyContactPayload;
    const res = await api.patch(
      ENDPOINTS.PATIENT.UPDATE_EMERGENCY_CONTACT(id),
      data,
      {
        authRole: ROLE_VALUES.lower.PATIENT,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const createPatientProfile = async (payload: PatientProfilePayload) => {
  try {
    const res = await api.post(ENDPOINTS.PATIENT.CREATE_PROFILE, payload, {
      authRole: ROLE_VALUES.lower.PATIENT,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
