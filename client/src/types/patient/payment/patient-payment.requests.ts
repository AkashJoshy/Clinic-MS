import type { PatientPaymentFilterStatus } from "./patient-payment.types";

export interface GetPatientPaymentsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: PatientPaymentFilterStatus;
}