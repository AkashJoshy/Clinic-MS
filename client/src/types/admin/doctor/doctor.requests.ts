import type { Gender } from "@/types/patient/patient.types";
import type { DoctorRejectData, DoctorStatusUpdateData } from "./doctor.types";
import type { UpdateStatusPayload } from "@/types/shared/common/common.types";

export type GetDoctorsQueryParams = {
  search?: string | undefined;
  gender?: Gender | undefined;
  departmentIds?: string[] | undefined;
  sortBy: string;
  limit: number;
  approvedPage: number;
  pendingPage: number;
  rejectedPage: number;
};

export type ApproveDoctorPayload = DoctorStatusUpdateData;

export type RejectDoctorPayload = DoctorRejectData;

export interface UpdateDoctorStatusPayload extends UpdateStatusPayload {}

export interface VerifyDocumentPayload {
  id: string;
  name: string;
  action: "VERIFY" | "REJECT";
  documentRelatedTo: "CLINIC" | "DOCTOR";
  documentField:
    | "registrationDoc"
    | "medicalLicenceDoc"
    | "establishmentLicenceDoc";
  url: string;
}
