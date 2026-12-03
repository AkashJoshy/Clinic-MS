import { Types } from "mongoose";

import Patient from "../../domain/entities/patient.entity.ts";
import type { IPatient } from "../models/patient/patient.types.ts";

export class PatientPersistenceMapper {
  static toDomain(doc: IPatient): Patient {
    return Patient.create(
      {
        id: doc._id.toString(),
        userId: doc.userId.toString(),
        displayName: doc.displayName,
        imageUrl: doc.imageUrl,
        relation: doc.relation,
        dateOfBirth: doc.dateOfBirth,
        gender: doc.gender,
        medicalInformation: doc.medicalInformation
          ? {
              bloodGroup: doc.medicalInformation.bloodGroup ?? "",
              allergies: doc.medicalInformation.allergies ?? [],
              chronicConditions: doc.medicalInformation.chronicConditions ?? [],
            }
          : {
              bloodGroup: "",
              allergies: [],
              chronicConditions: [],
            },
        emergencyContact: doc.emergencyContact
          ? {
              name: doc.emergencyContact.name ?? "",
              phone: doc.emergencyContact.phone ?? "",
              relationship: doc.emergencyContact.relationship ?? "",
            }
          : {
              name: "",
              phone: "",
              relationship: "",
            },
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      },
      doc.patientNumber,
    );
  }

  static toPersistence(entity: Patient): Partial<IPatient> {
    return {
      userId: new Types.ObjectId(entity.userId),
      displayName: entity.displayName,
      patientNumber: entity.patientNumber,
      imageUrl: entity.imageUrl,
      relation: entity.relation,
      dateOfBirth: entity.dateOfBirth,
      gender: entity.gender,
      medicalInformation: entity.medicalInformation
        ? {
            bloodGroup: entity.medicalInformation.bloodGroup,
            allergies: entity.medicalInformation.allergies,
            chronicConditions: entity.medicalInformation.chronicConditions,
          }
        : {
            bloodGroup: "",
            allergies: [],
            chronicConditions: [],
          },
      emergencyContact: entity.emergencyContact
        ? {
            name: entity.emergencyContact.name ?? "",
            phone: entity.emergencyContact.phone ?? "",
            relationship: entity.emergencyContact.relationship ?? "",
          }
        : {
            name: "",
            phone: "",
            relationship: "",
          },
    };
  }
}
