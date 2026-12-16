import type { Gender } from "@/types/patient/patient.types";
import type { UpdateStatusPayload } from "@/types/shared/common/common.types";

export type GetPatientsQueryParams = {
  search?: string | undefined;
  gender?: Gender | undefined;
  status?: "ACTIVE" | "INACTIVE" | undefined;
  sortBy?: string | undefined;
  limit?: number | undefined;
  page?: number | undefined;
};

export interface UpdatePatientStatusPayload extends UpdateStatusPayload {}
