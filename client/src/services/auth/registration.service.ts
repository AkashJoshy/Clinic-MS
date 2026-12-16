import api from "@/api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";
import type { RegisterUserPayload, ResendOtpPayload, VerifyOtpPayload } from "@/types/auth/auth.requests";

export const registerUser = async (payload: RegisterUserPayload) => {
  try {
    const res = await api.post(ENDPOINTS.AUTH.REGISTER, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const registerDoctor = async (payload: FormData) => {
  try {
    const res = await api.post(ENDPOINTS.DOCTOR.REGISTER, payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      timeout: 180000,
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const verifyEmail = async (payload: VerifyOtpPayload) => {
  try {
    const res = await api.patch(ENDPOINTS.AUTH.VERIFY_EMAIL, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const resendOtp = async (payload: ResendOtpPayload) => {
  try {
    const res = await api.patch(ENDPOINTS.AUTH.RESEND_OTP, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};
