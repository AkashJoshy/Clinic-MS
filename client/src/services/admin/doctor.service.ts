import api from "@/api/axios";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";
import { ENDPOINTS } from "../endpoints";
import type {
  ApproveDoctorPayload,
  GetDoctorsQueryParams,
  RejectDoctorPayload,
  UpdateDoctorStatusPayload,
  VerifyDocumentPayload,
} from "@/types/admin/doctor/doctor.requests";

export const getAllDoctors = async (params: GetDoctorsQueryParams) => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.DOCTORS, {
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

export const approveDoctor = async (payload: ApproveDoctorPayload) => {
  try {
    const { id, reviewMessage } = payload;
    const res = await api.patch(
      ENDPOINTS.ADMIN.APPROVE_DOCTOR(id),
      {
        reviewMessage,
      },
      {
        authRole: ROLE_VALUES.lower.ADMIN,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const rejectDoctor = async (payload: RejectDoctorPayload) => {
  try {
    const { doctorId, ...data } = payload;
    const res = await api.patch(ENDPOINTS.ADMIN.REJECT_DOCTOR(doctorId), data, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const getDoctor = async (doctorId: string) => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.DOCTOR(doctorId), {
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateDoctorStatus = async (
  payload: UpdateDoctorStatusPayload,
) => {
  try {
    const { id, action } = payload;
    const res = await api.patch(
      ENDPOINTS.ADMIN.UPDATE_DOCTOR(id),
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

export const verifyDoctorDocument = async (payload: VerifyDocumentPayload) => {
  try {
    const { id, ...data } = payload;
    const res = await api.patch(
      ENDPOINTS.ADMIN.VERIFY_DOCTOR_DOCUMENT(id),
      data,
      {
        authRole: ROLE_VALUES.lower.ADMIN,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const verifyClinicDocument = async (payload: VerifyDocumentPayload) => {
  try {
    const { id, ...data } = payload;
    const res = await api.patch(
      ENDPOINTS.ADMIN.VERIFY_CLINIC_DOCUMENT(id),
      data,
      {
        authRole: ROLE_VALUES.lower.ADMIN,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
