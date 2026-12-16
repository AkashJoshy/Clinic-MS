import type { Session } from "react-router-dom";
import type {
  ApprovalStatus,
  VerifyPlainUrl,
} from "../shared/common/common.types";
import type { BaseAddress } from "../patient/patient.types";
import type { WeeklySchedule } from "./schedule/schedule.types";

export interface LocationType {
  type: "Point";
  coordinates: [longitude: number, latitude: number];
}

export type ClinicStatus = ApprovalStatus;

export interface Clinic {
  id: string | null;
  name: string;
  registrationNumber: string;
  about: string;
  altPhone: string | null;
  yearOfEstablished: number;
  registrationDoc: VerifyPlainUrl;
  establishmentLicenceDoc: VerifyPlainUrl;
  location: LocationType;
  status: ClinicStatus;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export type ClinicCard = Pick<
  Clinic,
  "name" | "about" | "id" | "location" | "status"
> & {
  clinicAddress: BaseAddress | null;
} & {
  establishmentLicenceDoc: VerifyPlainUrl;
} & {
  registrationDoc: VerifyPlainUrl;
};
