import mongoose, { Types } from "mongoose";
import { DoctorClinic } from "../../domain/entities/doctor-clinic.entity.ts";
import { BaseRepository } from "./base/base.repository.ts";
import type { IDoctorClinicRepository } from "../../domain/repositories/i-doctor-clinic.repository.ts";
import type { IDoctorClinic } from "../models/doctor-clinic/doctor.clinic.types.ts";
import { DoctorClinicModel } from "../models/doctor-clinic/doctor-clinic.model.ts";
import { DoctorClinicPersistenceMapper } from "../mappers/doctor-clinic.persistence-mapper.ts";

export class DoctorClinicRepository
  extends BaseRepository<DoctorClinic, IDoctorClinic>
  implements IDoctorClinicRepository
{
  constructor() {
    super(DoctorClinicModel);
  }

  async findByClinicIds(ids: string[]): Promise<DoctorClinic[] | []> {
    if (!ids.length) return [];

    const docs = await DoctorClinicModel.find({
      clinicId: {
        $in: ids.map((id) => new mongoose.Types.ObjectId(id)),
      },
    });

    return docs.map((doc) => this.toDomain(doc));
  }

  protected toDomain(doc: IDoctorClinic): DoctorClinic {
    return DoctorClinicPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: DoctorClinic): Partial<IDoctorClinic> {
    return DoctorClinicPersistenceMapper.toPersistence(entity);
  }
}
