import type { GetPatientPaymentsQueryParams } from "@/types/patient/payment/patient-payment.requests";
import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { handleServiceError } from "../service-error-handler";

export const fetchPatientPayments = async (
  params: GetPatientPaymentsQueryParams,
) => {
  try {
    const res = await api.get(ENDPOINTS.PATIENT.PAYMENTS, {
      params,
      authRole: "patient",
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }

};
