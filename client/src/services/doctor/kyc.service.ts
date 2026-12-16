import type { BankAccountData } from "@/schemas/doctor/settings";
import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";

export const getDoctorKycDetails = async () => {
  try {
    const res = await api.get(ENDPOINTS.DOCTOR.GET_KYC_DETAILS, {
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const updatePanDetails = async (data: FormData) => {
  try {
    const res = await api.patch(ENDPOINTS.DOCTOR.UPDATE_PAN_DETAILS, data, {
      headers: { "Content-Type": "multipart/formData" },
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const updateBankDetails = async (data: BankAccountData) => {
  try {
    const res = await api.patch(ENDPOINTS.DOCTOR.UPDATE_BANK_DETAILS, data, {
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};

export const updateAadhaarDetails = async (data: FormData) => {
  try {
    const res = await api.patch(ENDPOINTS.DOCTOR.UPDATE_AADHAAR_DETAILS, data, {
      headers: { "Content-Type": "multipart/formData" },
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};
