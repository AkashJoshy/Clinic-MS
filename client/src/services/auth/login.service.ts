import api from "@/api/interceptors";
import type { GoogleAuthMode } from "@/types/auth/auth.types";
import { ENDPOINTS } from "../endpoints";
import { handleServiceError } from "../service-error-handler";
import type { LoginPayload } from "@/types/auth/auth.requests";

export const loginUser = async (payload: LoginPayload) => {
  try {
    const res = await api.post(ENDPOINTS.AUTH.LOGIN, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const loginAdmin = async (payload: LoginPayload) => {
  try {
    const res = await api.post(ENDPOINTS.AUTH.ADMIN_LOGIN, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const loginDoctor = async (payload: LoginPayload) => {
  try {
    const res = await api.post(ENDPOINTS.AUTH.DOCTOR_LOGIN, payload);
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const initiateGoogleAuth = (mode: GoogleAuthMode) => {
  const apiUrl = import.meta.env.VITE_API_BASE_URL;
  window.location.href = `${apiUrl}${ENDPOINTS.AUTH.GOOGLE}?mode=${mode}`;
};
