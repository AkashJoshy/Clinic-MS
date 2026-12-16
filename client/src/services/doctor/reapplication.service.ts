import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { handleServiceError } from "../service-error-handler";
import type { UpdateReapplicationPayload } from "@/types/doctor/reapplication/reapplication.requests";

export const fetchDoctorReapplication = async (token: string) => {
  try {
    const res = await api.get(ENDPOINTS.DOCTOR.REAPPLICATION_DETAILS(token));
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const UpdateDoctorReapplication = async (payload: UpdateReapplicationPayload) => {
  try {
    const { formData, token } = payload;
    const res = await api.patch(
      ENDPOINTS.DOCTOR.REAPPLICATION_DETAILS(token),
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
