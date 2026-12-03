import type { DoctorClinicToken } from "../entities/doctor-clinic-token.entity.ts";
import type { IBaseRepository } from "./i-base.repository.ts";
import type { IDoctorClinicToken } from "../../infrastructure/models/doctor-clinic-token/doctor-clinic-token.types.ts";

export interface IDoctorClinicTokenRepository extends IBaseRepository<
  DoctorClinicToken,
  IDoctorClinicToken
> {
  findByDoctorClinicAndDate(
    doctorClinicId: string,
    date: string,
  ): Promise<DoctorClinicToken | null>;

  incrementTokenNumber(id: string): Promise<DoctorClinicToken | null>;

  findOrCreate(data: {
    doctorId: string;
    doctorClinicId: string;
    clinicId: string;
    date: string;
    maxTokenNumber?: number;
  }): Promise<DoctorClinicToken>;
}
