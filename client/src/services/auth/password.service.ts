import api from "@/api/interceptors";
import { ENDPOINTS } from "../endpoints";
import type { ChangePasswordPayload, ForgotPasswordPayload, ResetPasswordPayload } from "@/types/auth/auth.requests";
import { handleServiceError } from "../service-error-handler";

export const forgotPassword = async (payload: ForgotPasswordPayload) => {
  try {
    const res = await api.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const forgotDoctorPassword = async (payload: ForgotPasswordPayload) => {
  try {
    const res = await api.post(ENDPOINTS.AUTH.FORGOT_DOCTOR_PASSWORD, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const forgotAdminPassword = async (payload: ForgotPasswordPayload) => {
  try {
    const res = await api.post(ENDPOINTS.AUTH.FORGOT_ADMIN_PASSWORD, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const resetPassword = async (payload: ResetPasswordPayload) => {
  try {
    const res = await api.patch(ENDPOINTS.AUTH.RESET_PASSWORD, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const resetClinicPassword = async (payload: ResetPasswordPayload) => {
  try {
    const res = await api.patch(ENDPOINTS.AUTH.RESET_DOCTOR_PASSWORD, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const resetAdminPassword = async (payload: ResetPasswordPayload) => {
  try {
    const res = await api.patch(ENDPOINTS.AUTH.RESET_ADMIN_PASSWORD, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const changeDoctorPassword = async (payload: ChangePasswordPayload) => {
  try {
    const { userId, ...updatedData } = payload;
    const res = await api.patch(
      ENDPOINTS.AUTH.CHANGE_DOCTOR_PASSWORD(userId),
      updatedData,
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};
