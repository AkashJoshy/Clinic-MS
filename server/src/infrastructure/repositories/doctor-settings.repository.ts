import { Types } from "mongoose";

import { DoctorSettings } from "../../domain/entities/doctor-settings.entity.ts";
import { DoctorSettingsModel } from "../models/doctor-settings/doctor-settings.model.ts";

import type { IDoctorSettingsRepository } from "../../domain/repositories/i-doctor-settings.repository.ts";
import type { IDoctorSettings } from "../models/doctor-settings/doctor-settings.types.ts";

import { BaseRepository } from "./base/base.repository.ts";
import { DoctorSettingsPersistenceMapper } from "../mappers/doctor-settings.persistence-mapper.ts";

export class DoctorSettingsRepository
  extends BaseRepository<DoctorSettings, IDoctorSettings>
  implements IDoctorSettingsRepository
{
  constructor() {
    super(DoctorSettingsModel);
  }

  protected toDomain(doc: IDoctorSettings): DoctorSettings {
    return DoctorSettingsPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: DoctorSettings): Partial<IDoctorSettings> {
    return DoctorSettingsPersistenceMapper.toPersistence(entity);
  }

  async findByDoctorId(doctorId: string): Promise<DoctorSettings | null> {
    const doc = await DoctorSettingsModel.findOne({
      doctorId: new Types.ObjectId(doctorId),
    }).lean();

    if (!doc) return null;

    return this.toDomain(doc);
  }
}
