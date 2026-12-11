import type { DoctorClinicTokenSlot } from "../entities/doctor-clinic-token-slot.entity.ts";
import type { IBaseRepository } from "./i-base.repository.ts";
import type { IDoctorClinicTokenSlot } from "../../infrastructure/models/doctor-clinic-token-slot/doctor-clinic-token-slot.types.ts";

export interface IDoctorClinicTokenSlotRepository
  extends IBaseRepository<DoctorClinicTokenSlot, IDoctorClinicTokenSlot> {
  
  findByTokenId(doctorClinicTokenId: string): Promise<DoctorClinicTokenSlot[]>;
  
  findByTokenIdAndNumber(
    doctorClinicTokenId: string,
    tokenNumber: number,
  ): Promise<DoctorClinicTokenSlot | null>;
  
  findHeldSlotsByPatient(patientId: string): Promise<DoctorClinicTokenSlot[]>;
  
  isPatientLimit(patientId: string): Promise<boolean>

  holdSlot(
    doctorClinicTokenId: string,
    tokenNumber: number,
    patientId: string,
    heldUntil: Date,
  ): Promise<DoctorClinicTokenSlot | null>;
  
  confirmBooking(
    id: string,
    appointmentId: string,
    paymentId?: string | null,
  ): Promise<DoctorClinicTokenSlot | null>;
  
  releaseExpiredHolds(doctorClinicTokenId?: string): Promise<number>;
}
