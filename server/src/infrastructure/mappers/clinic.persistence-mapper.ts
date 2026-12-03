import { Clinic } from "../../domain/entities/clinic.entity.ts";
import type { IClinic } from "../models/clinic/clinic.types.ts";

export class ClinicPersistenceMapper {
  static toDomain(doc: IClinic): Clinic {
    return Clinic.create({
      id: doc._id?.toString() ?? null,
      name: doc.name,
      registrationNumber: doc.registrationNumber,
      about: doc.about,
      altPhone: doc.altPhone,
      registrationDoc: doc.registrationDoc,
      establishmentLicenceDoc: doc.establishmentLicenceDoc,
      location: {
        type: doc.location.type,
        coordinates: [doc.location.coordinates[0], doc.location.coordinates[1]],
      },
      status: doc.status,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(entity: Clinic): Partial<IClinic> {
    return {
      name: entity.name,
      registrationNumber: entity.registrationNumber,
      about: entity.about,
      altPhone: entity.altPhone,
      registrationDoc: entity.registrationDoc,
      establishmentLicenceDoc: entity.establishmentLicenceDoc,
      location: {
        type: entity.location.type,
        coordinates: [
          entity.location.coordinates[0],
          entity.location.coordinates[1],
        ],
      },
      status: entity.status,
      createdAt: entity.createdAt ?? null,
      updatedAt: entity.updatedAt ?? null,
    };
  }
}
