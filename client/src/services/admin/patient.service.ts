import api from "@/api/axios";
import { ROLE_VALUES } from "@/constants/role.constants";
import { ENDPOINTS } from "../endpoints";
import type {
  GetPatientsQueryParams,
  UpdatePatientStatusPayload,
} from "@/types/admin/patient/patient.requests";
import { handleServiceError } from "../service-error-handler";

export const getAllPatients = async (params?: GetPatientsQueryParams) => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.PATIENTS, {
      params,
      paramsSerializer: {
        indexes: null,
      },
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const getPatient = async (patientId: string) => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.PATIENT(patientId), {
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updatePatient = async (data: UpdatePatientStatusPayload) => {
  try {
    const { id, action } = data;
    const res = await api.patch(
      ENDPOINTS.ADMIN.PATIENT(id),
      { action },
      {
        authRole: ROLE_VALUES.lower.ADMIN,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
