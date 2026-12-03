import mongoose from "mongoose";
import { DoctorClinicToken } from "../../domain/entities/doctor-clinic-token.entity.ts";
import { BaseRepository } from "./base/base.repository.ts";
import type { IDoctorClinicTokenRepository } from "../../domain/repositories/i-doctor-clinic-token.repository.ts";
import type { IDoctorClinicToken } from "../models/doctor-clinic-token/doctor-clinic-token.types.ts";
import { DoctorClinicTokenModel } from "../models/doctor-clinic-token/doctor-clinic-token.model.ts";
import { DoctorClinicTokenPersistenceMapper } from "../mappers/doctor-clinic-token.persistence-mapper.ts";

export class DoctorClinicTokenRepository
  extends BaseRepository<DoctorClinicToken, IDoctorClinicToken>
  implements IDoctorClinicTokenRepository
{
  constructor() {
    super(DoctorClinicTokenModel);
  }

  async findByDoctorClinicAndDate(
    doctorClinicId: string,
    date: string,
  ): Promise<DoctorClinicToken | null> {
    const doc = await DoctorClinicTokenModel.findOne({
      doctorClinicId: new mongoose.Types.ObjectId(doctorClinicId),
      date,
    }).lean();

    return doc ? this.toDomain(doc) : null;
  }

  async incrementTokenNumber(id: string): Promise<DoctorClinicToken | null> {
    const doc = await DoctorClinicTokenModel.findOneAndUpdate(
      {
        _id: new mongoose.Types.ObjectId(id),
        $expr: { $lt: ["$lastTokenNumber", "$maxTokenNumber"] },
      },
      { $inc: { lastTokenNumber: 1 } },
      { returnDocument: "after", runValidators: true },
    ).lean();

    return doc ? this.toDomain(doc) : null;
  }

  async findOrCreate(data: {
    doctorId: string;
    doctorClinicId: string;
    clinicId: string;
    date: string;
    maxTokenNumber?: number;
  }): Promise<DoctorClinicToken> {
    const doc = await DoctorClinicTokenModel.findOneAndUpdate(
      {
        doctorClinicId: new mongoose.Types.ObjectId(data.doctorClinicId),
        date: data.date,
      },
      {
        $setOnInsert: {
          doctorId: new mongoose.Types.ObjectId(data.doctorId),
          clinicId: new mongoose.Types.ObjectId(data.clinicId),
          lastTokenNumber: 0,
          maxTokenNumber: data.maxTokenNumber ?? 20,
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    ).lean();

    return this.toDomain(doc!);
  }

  protected toDomain(doc: IDoctorClinicToken): DoctorClinicToken {
    return DoctorClinicTokenPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(
    entity: DoctorClinicToken,
  ): Partial<IDoctorClinicToken> {
    return DoctorClinicTokenPersistenceMapper.toPersistence(entity);
  }
}
