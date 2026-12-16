import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";
import type { UpdateDoctorSettingsPayload } from "@/types/doctor/settings/doctor-settings.requests";

export const updateDoctorSettingsDetails = async (
  payload: UpdateDoctorSettingsPayload,
) => {
  try {
    const res = await api.patch(
      ENDPOINTS.DOCTOR.UPDATE_DOCTOR_SETTINGS,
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

export const getDoctorSettingsDetails = async () => {
  try {
    const res = await api.get(ENDPOINTS.DOCTOR.GET_DOCTOR_SETTINGS, {
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
