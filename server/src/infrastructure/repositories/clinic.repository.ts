import { Clinic } from "../../domain/entities/clinic.entity.ts";
import type { IClinicRepository } from "../../domain/repositories/i-clinic.repository.ts";
import { ClinicPersistenceMapper } from "../mappers/clinic.persistence-mapper.ts";
import { ClinicModel } from "../models/clinic/clinic.model.ts";
import type { IClinic } from "../models/clinic/clinic.types.ts";
import { BaseRepository } from "./base/base.repository.ts";

export class ClinicRepository
  extends BaseRepository<Clinic, IClinic>
  implements IClinicRepository
{
  constructor() {
    super(ClinicModel);
  }
  protected toDomain(doc: IClinic): Clinic {
    return ClinicPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: Clinic): Partial<IClinic> {
    return ClinicPersistenceMapper.toPersistence(entity);
  }

  async findByRegistrationNumber(
    registrationNumber: string,
  ): Promise<Clinic | null> {
    let doc = await ClinicModel.findOne({ registrationNumber });
    if (!doc) return null;
    return this.toDomain(doc);
  }

  async findNearClinics(
    longitude: number,
    latitude: number,
    radius: number,
  ): Promise<Clinic[]> {
    let docs = await ClinicModel.aggregate([
      {
        $geoNear: {
          near: {
            type: "Point",
            coordinates: [longitude, latitude],
          },
          distanceField: "distanceMetres",
          maxDistance: radius * 1000,
          spherical: true,
          query: { status: "ACTIVE" },
        },
      },
    ]);

    return docs.map((doc) => this.toDomain(doc));
  }
}
