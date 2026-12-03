import { Types } from "mongoose";

import { DoctorClinicToken } from "../../domain/entities/doctor-clinic-token.entity.ts";
import type { IDoctorClinicToken } from "../models/doctor-clinic-token/doctor-clinic-token.types.ts";

export class DoctorClinicTokenPersistenceMapper {
  static toDomain(doc: IDoctorClinicToken): DoctorClinicToken {
    return DoctorClinicToken.create({
      id: doc._id?.toString() ?? null,
      doctorId: doc.doctorId?.toString() ?? "",
      doctorClinicId: doc.doctorClinicId?.toString() ?? "",
      clinicId: doc.clinicId?.toString() ?? "",
      date: doc.date,
      lastTokenNumber: doc.lastTokenNumber,
      maxTokenNumber: doc.maxTokenNumber,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(entity: DoctorClinicToken): Partial<IDoctorClinicToken> {
    return {
      doctorId: entity.doctorId ? new Types.ObjectId(entity.doctorId) : null,

      doctorClinicId: entity.doctorClinicId
        ? new Types.ObjectId(entity.doctorClinicId)
        : null,

      clinicId: entity.clinicId ? new Types.ObjectId(entity.clinicId) : null,

      date: entity.date,
      lastTokenNumber: entity.lastTokenNumber,
      maxTokenNumber: entity.maxTokenNumber,

      ...(entity.createdAt && { createdAt: entity.createdAt }),
      ...(entity.updatedAt && { updatedAt: entity.updatedAt }),
    };
  }
}
