import type { BaseAddress } from "../../patient/patient.types";
import type { Doctor } from "../doctor.types";

export type DoctorReapplicationStatus =
  | "PENDING"
  | "SUBMITTED"
  | "APPROVED"
  | "REJECTED"
  | "EXPIRED";

export interface DoctorReapplication {
  id: string | null;
  doctorId: string | null;
  tokenHash: string;
  tokenExpiresAt: Date;
  status: DoctorReapplicationStatus;
  fieldsToReupload: string[];
  reviewMessage: string | null;
  reviewedReason: string | null;
  submittedAt: Date | null;
  reviewedAt: Date | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface GetReapplicationDetails {
  doctor: Doctor;
  clinicAddress: BaseAddress;
  fieldsToReupload: DoctorReapplication["fieldsToReupload"];
  reviewMessage: string | null;
  rejectionReason: string | null;
}
