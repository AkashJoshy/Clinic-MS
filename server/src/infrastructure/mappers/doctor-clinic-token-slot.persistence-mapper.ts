import { Types } from "mongoose";

import { DoctorClinicTokenSlot } from "../../domain/entities/doctor-clinic-token-slot.entity.ts";
import type { IDoctorClinicTokenSlot } from "../models/doctor-clinic-token-slot/doctor-clinic-token-slot.types.ts";

export class DoctorClinicTokenSlotPersistenceMapper {
  static toDomain(
    doc: IDoctorClinicTokenSlot,
  ): DoctorClinicTokenSlot {
    return DoctorClinicTokenSlot.create({
      id: doc._id?.toString() ?? null,
      doctorClinicTokenId: doc.doctorClinicTokenId?.toString() ?? "",
      patientId: doc.patientId?.toString() ?? null,
      tokenNumber: doc.tokenNumber,
      status: doc.status,
      heldUntil: doc.heldUntil,
      appointmentId: doc.appointmentId?.toString() ?? null,
      paymentId: doc.paymentId ?? null,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(
    entity: DoctorClinicTokenSlot,
  ): Partial<IDoctorClinicTokenSlot> {
    return {
      doctorClinicTokenId: entity.doctorClinicTokenId
        ? new Types.ObjectId(entity.doctorClinicTokenId)
        : null,

      patientId: entity.patientId
        ? new Types.ObjectId(entity.patientId)
        : null,

      tokenNumber: entity.tokenNumber,
      status: entity.status,
      heldUntil: entity.heldUntil,

      appointmentId: entity.appointmentId
        ? new Types.ObjectId(entity.appointmentId)
        : null,

      paymentId: entity.paymentId,

      ...(entity.createdAt && { createdAt: entity.createdAt }),
      ...(entity.updatedAt && { updatedAt: entity.updatedAt }),
    };
  }
}