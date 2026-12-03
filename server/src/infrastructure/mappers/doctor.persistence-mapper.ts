import { Types } from "mongoose";

import { Doctor } from "../../domain/entities/doctor.entity.ts";
import type { IDoctor } from "../models/doctor/doctor.types.ts";

export class DoctorPersistenceMapper {
  static toDomain(doc: IDoctor): Doctor {
    return Doctor.create({
      id: doc._id.toString(),
      userId: doc.userId ? doc.userId.toString() : null,
      displayName: doc.displayName,
      doctorCode: doc.doctorCode,
      bio: doc.bio,
      profilePicture: doc.profilePicture,
      languages: doc.languages,
      gender: doc.gender,
      departmentId: doc.departmentId.toString(),
      specialization: doc.specialization,
      qualification: doc.qualification,
      experienceYears: doc.experienceYears,
      licenceNumber: doc.licenceNumber,
      averageRating: doc.averageRating,
      totalReviews: doc.totalReviews,
      registrationDoc: doc.registrationDoc,
      medicalLicenceDoc: doc.medicalLicenceDoc,
      status: doc.status,
      reviewedAt: doc.reviewedAt,
      reviewedMessage: doc.reviewedMessage,
      subscription: {
        current: doc.subscription.current,
        history: doc.subscription.history,
      },
      reviewedReason: doc.reviewedMessage ?? null,
      fieldsToReupload: doc.fieldsToReupload ?? [],
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(entity: Doctor): Partial<IDoctor> {
    return {
      userId: new Types.ObjectId(entity.userId!),
      displayName: entity.displayName,
      doctorCode: entity.doctorCode,
      bio: entity.bio,
      profilePicture: entity.profilePicture,
      languages: entity.languages,
      gender: entity.gender,
      departmentId: entity.departmentId,
      specialization: entity.specialization,
      qualification: entity.qualification,
      experienceYears: entity.experienceYears,
      licenceNumber: entity.licenceNumber,
      averageRating: entity.averageRating,
      totalReviews: entity.totalReviews,
      registrationDoc: entity.registrationDoc,
      medicalLicenceDoc: entity.medicalLicenceDoc,
      status: entity.status,
      subscription: {
        current: entity.subscription.current,
        history: entity.subscription.history,
      },
      reviewedAt: entity.reviewedAt,
      reviewedMessage: entity.reviewedMessage,
      reviewedReason: entity.reviewedMessage ?? null,
      fieldsToReupload: entity.fieldsToReupload ?? [],
    };
  }
}
