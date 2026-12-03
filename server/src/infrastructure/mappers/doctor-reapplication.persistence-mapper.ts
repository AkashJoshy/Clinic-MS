import { Types } from "mongoose";

import { DoctorReapplication } from "../../domain/entities/doctor-reapplication.entity.ts";
import type { IDoctorReapplication } from "../models/doctor-reapplication/doctor-reapplication.types.ts";

export class DoctorReapplicationPersistenceMapper {
  static toDomain(doc: IDoctorReapplication): DoctorReapplication {
    return DoctorReapplication.create({
      id: doc._id?.toString() ?? null,
      doctorId: doc.doctorId?.toString() ?? null,
      tokenHash: doc.tokenHash,
      tokenExpiresAt: doc.tokenExpiresAt,
      status: doc.status,
      fieldsToReupload: doc.fieldsToReupload,
      reviewMessage: doc.reviewMessage,
      reviewedReason: doc.reviewedReason,
      submittedAt: doc.submittedAt,
      reviewedAt: doc.reviewedAt,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(
    entity: DoctorReapplication,
  ): Partial<IDoctorReapplication> {
    return {
      doctorId: entity.doctorId ? new Types.ObjectId(entity.doctorId) : null,
      tokenHash: entity.tokenHash,
      tokenExpiresAt: entity.tokenExpiresAt,
      status: entity.status,
      fieldsToReupload: entity.fieldsToReupload,
      reviewMessage: entity.reviewMessage,
      reviewedReason: entity.reviewedReason,
      submittedAt: entity.submittedAt,
      reviewedAt: entity.reviewedAt,
    };
  }
}
